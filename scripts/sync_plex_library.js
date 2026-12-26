/**
 * Brian's Theater — Plex Library Index Sync (Zero Dependencies)
 * Usage:
 *   PLEX_URL="http://127.0.0.1:32400" PLEX_TOKEN="YOUR_TOKEN" node scripts/sync_plex_library.js
 * Or place { "plexUrl": "http://127.0.0.1:32400", "plexToken": "YOUR_TOKEN" } in scripts/plex_sync_config.json
 */
const fs = require('fs');
const path = require('path');

const THEATER_FIREBASE_SECRET = String(process.env.THEATER_FIREBASE_SECRET || '').trim();
const FIREBASE_INDEX_BASE_URL = 'https://brianstheater-default-rtdb.firebaseio.com/theaterSync/plexLibraryIndex.json';
const CONFIG_PATH = path.join(__dirname, 'plex_sync_config.json');

function loadConfig() {
  let cfg = {};
  if (fs.existsSync(CONFIG_PATH)) {
    try { cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8')) || {}; } catch (e) {}
  }
  const plexUrl = (process.env.PLEX_URL || cfg.plexUrl || 'http://127.0.0.1:32400').replace(/\/+$/, '');
  const plexToken = process.env.PLEX_TOKEN || cfg.plexToken || '';
  return { plexUrl, plexToken };
}

function normalizeTitle(t) {
  return String(t || '').replace(/^🎬\s*/, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function extractTmdbId(guids) {
  if (!Array.isArray(guids)) return null;
  for (const g of guids) {
    const idStr = String((g && g.id) || '');
    const m = idStr.match(/tmdb:\/\/(\d+)/i);
    if (m) return m[1];
  }
  return null;
}

async function plexGetJson(url, token) {
  const res = await fetch(url, {
    headers: {
      'Accept': 'application/json',
      'X-Plex-Token': token
    }
  });
  if (!res.ok) throw new Error(`Plex HTTP ${res.status} on ${url}`);
  return res.json();
}

(async () => {
  if (!THEATER_FIREBASE_SECRET) {
    console.error('Missing THEATER_FIREBASE_SECRET environment variable. Set THEATER_FIREBASE_SECRET before running this script.');
    process.exit(1);
  }
  const { plexUrl, plexToken } = loadConfig();
  if (!plexToken) {
    console.error('Missing PLEX_TOKEN. Set PLEX_TOKEN env var or create scripts/plex_sync_config.json');
    process.exit(1);
  }

  console.log(`Connecting to Plex server at ${plexUrl}...`);
  const sectionsJson = await plexGetJson(`${plexUrl}/library/sections`, plexToken);
  const dirs = (sectionsJson.MediaContainer && sectionsJson.MediaContainer.Directory) || [];
  const targetSections = dirs.filter(d => d && (d.type === 'movie' || d.type === 'show'));

  const items = [];
  for (const sec of targetSections) {
    console.log(`Reading Plex section "${sec.title}" (${sec.type})...`);
    const libJson = await plexGetJson(`${plexUrl}/library/sections/${sec.key}/all?includeGuids=1`, plexToken);
    const metaList = (libJson.MediaContainer && libJson.MediaContainer.Metadata) || [];
    for (const m of metaList) {
      if (!m || !m.title) continue;
      items.push({
        title: m.title,
        norm: normalizeTitle(m.title),
        year: m.year ? String(m.year) : '',
        tmdbId: extractTmdbId(m.Guid),
        type: sec.type
      });
    }
  }

  const payload = {
    updatedAt: Date.now(),
    totalCount: items.length,
    serverName: (sectionsJson.MediaContainer && sectionsJson.MediaContainer.title1) || 'Plex Media Server',
    items
  };

  console.log(`Uploading ${items.length} Plex titles to Firebase RTDB...`);
  const fbRes = await fetch(`${FIREBASE_INDEX_BASE_URL}?auth=${encodeURIComponent(THEATER_FIREBASE_SECRET)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!fbRes.ok) throw new Error(`Firebase PUT HTTP ${fbRes.status}`);
  console.log(`Done! Synced ${items.length} Plex titles to Brian's Theater.`);
})().catch(err => {
  console.error('Plex sync failed:', err.message);
  process.exit(1);
});
