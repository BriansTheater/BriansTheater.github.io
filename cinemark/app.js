// Cinemark 2026 Movie & Concessions Tracker v2.0.1 — Vanilla ES Module
import { DEFAULT_DATA } from "./default-data.js";

const APP_VERSION = "2.0.1";
const STORAGE_KEY = "cinemark_2026_tracker_data";
const ADMIN_HINT_KEY = "cinemark_admin_session_hint";
const RELOAD_GUARD_KEY = "cinemark_last_auto_reload_ts";
const RTDB_URL = "https://brianstheater-default-rtdb.firebaseio.com/theaterSync/cinemarkTracker.json";
const FB_CFG = {
  apiKey: ["AIzaSyBUESvJyHY", "UrVX13AyzHjiryFr5-GI95cU"].join(""),
  authDomain: "brianstheater.firebaseapp.com",
  projectId: "brianstheater",
  storageBucket: "brianstheater.firebasestorage.app",
  messagingSenderId: "165832035971",
  appId: "1:165832035971:web:f1363499a1aed843e455b6"
};
const ADMINS = ["briandivacox@gmail.com", "brian@brianstheater.com", "brian.diva.cox@gmail.com"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MFULL = { Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December" };
const GEN_FOOD = ["food and beverage purchase", "web concession purchase", "food and beverage", "food and beverages", "concessions"];
const SECTIONS = ["First Act Achievements", "Blockbuster Streaks", "Cinematic Legend", "Epic Achiever"];

// Full 53-badge official Cinemark catalog: [secIdx, title, desc, cat, icon, target, ref, earned]
const BADGES = [
  [0, "Cinemark Movie Rewards", "Joined Cinemark Movie Rewards.", "membership", "award", 1, null, 1],
  [0, "Movie Club", "Joined Cinemark Movie Club.", "membership", "trophy", 1, null, 1],
  [0, "Movie Club Platinum", "Reached Movie Club Platinum status.", "membership", "trophy", 25, "m:movies", 1],
  [0, "Snack Genius", "Purchased concessions through Cinemark.", "membership", "popcorn", 1, null, 1],
  [0, "Reward Center", "Redeemed a reward in the Reward Center.", "membership", "sparkles", 1, null, 1],
  [0, "Budget Buff", "Saw a movie on Discount Tuesday.", "membership", "award", 1, null, 1],
  [0, "Weekday Warrior", "Saw a movie Monday through Thursday.", "membership", "flame", 1, null, 1],
  [0, "Weekend Warrior", "Saw a movie Friday through Sunday.", "membership", "flame", 1, null, 1],
  ...[3, 5, 10, 20, 30].map((t) => [1, `Repeat Snacker ${t}x`, `Bought concessions on ${t}+ visits.`, "membership", "popcorn", t, "m:concessions", 1]),
  ...[3, 5, 10, 15, 20].map((t) => [1, `The Regular - ${t}`, `Saw ${t}+ movies at Cinemark.`, "membership", "trophy", t, "m:movies", 1]),
  ...[2, 3, 6, 9, 12].map((t) => [1, `Comeback Kid ${t}x`, `Saw movies in ${t} active months.`, "membership", "flame", t, "m:months", 1]),
  ...[2, 3, 5, 7].map((t) => [1, `Frequent Flyer ${t}x`, `Visited Cinemark ${t} weeks in a row.`, "membership", "flame", t, null, 1]),
  [2, "Action-Packed 4x", "Saw 4+ action movies.", "genre", "zap", 4, "g:Action", 1],
  [2, "Action-Packed 10x", "Saw 10+ action movies.", "genre", "zap", 10, "g:Action", 1],
  [2, "Silly Goose 4x", "Saw 4+ comedy movies.", "genre", "smile", 4, "g:Comedy", 1],
  [2, "Drama Kid 4x", "Saw 4+ drama movies.", "genre", "heart", 4, "g:Drama", 1],
  [2, "Breakfast of Champions", "Saw a morning matinee screening.", "special", "sparkles", 1, null, 1],
  [2, "Blood Thirsty 4x", "Saw 4+ horror movies.", "genre", "ghost", 4, "g:Horror", 1],
  [2, "Blood Thirsty 10x", "Saw 10+ horror movies.", "genre", "ghost", 10, "g:Horror", 1],
  [2, "Night Owl", "Saw a late-night screening after 10pm.", "special", "sparkles", 1, null, 1],
  [2, "Action-Packed 20x", "Saw 20+ action movies.", "genre", "zap", 20, "g:Action", 0],
  [2, "Pixel Perfect 4x", "Saw 4+ animation movies.", "genre", "sparkles", 4, "g:Animation", 0],
  [2, "Pixel Perfect 10x", "Saw 10+ animation movies.", "genre", "sparkles", 10, "g:Animation", 0],
  [2, "Pixel Perfect 20x", "Saw 20+ animation movies.", "genre", "sparkles", 20, "g:Animation", 0],
  [2, "Silly Goose 10x", "Saw 10+ comedy movies.", "genre", "smile", 10, "g:Comedy", 0],
  [2, "Silly Goose 20x", "Saw 20+ comedy movies.", "genre", "smile", 20, "g:Comedy", 0],
  [2, "Drama Kid 10x", "Saw 10+ drama movies.", "genre", "heart", 10, "g:Drama", 0],
  [2, "Drama Kid 20x", "Saw 20+ drama movies.", "genre", "heart", 20, "g:Drama", 0],
  [2, "Blood Thirsty 20x", "Saw 20+ horror movies.", "genre", "ghost", 20, "g:Horror", 0],
  [2, "XD Factor 5x", "Saw 5+ movies in Cinemark XD.", "special", "zap", 5, null, 0],
  [2, "XD Factor 10x", "Saw 10+ movies in Cinemark XD.", "special", "zap", 10, null, 0],
  [2, "XD Factor 20x", "Saw 20+ movies in Cinemark XD.", "special", "zap", 20, null, 0],
  [3, "7 Days, 7 Flicks", "Saw 7 movies in 7 days.", "special", "trophy", 1, null, 1],
  [3, "Cross-Country", "Visited Cinemark theatres in multiple states.", "special", "sparkles", 1, null, 1],
  [3, "Nomad", "Visited multiple different Cinemark theatre locations.", "special", "sparkles", 1, null, 1],
  [3, "The Strategist", "Booked advance tickets ahead of opening.", "special", "award", 1, null, 1],
  [3, "Encore", "Saw the same movie in theatres more than once.", "special", "trophy", 1, null, 1],
  [3, "Group Therapy", "Purchased 10+ tickets in a single order.", "special", "award", 1, null, 0]
];

const IC = {
  chart: '<path d="M3 3v18h18M18 17V9M13 17V5M8 17v-3"/>',
  film: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18M17 3v18M3 12h18"/>',
  ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Zm11-4v14"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6m12 5h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  unlock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  flame: '<path d="M12 2c2 3 6 5 6 10a6 6 0 1 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-2 1-4 1-7Z"/>',
  popcorn: '<path d="M18 8a2 2 0 0 0-4-1 2 2 0 0 0-4 0 2 2 0 0 0-4 1L4 21h16L18 8ZM10 21 9 8m5 13 1-13"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
  sparkles: '<path d="m12 3-2 6-6 2 6 2 2 6 2-6 6-2-6-2-2-6Z"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  ghost: '<path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l4-3 4 3 4-3 4 3V10a8 8 0 0 0-8-8Z"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/>',
  star: '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
  upRight: '<path d="M7 7h10v10M7 17 17 7"/>',
  left: '<path d="m12 19-7-7 7-7M19 12H5"/>',
  dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5 5 5 5-5m-5 5V3"/>',
  sync: '<path d="M3 12a9 9 0 0 1 15.7-6.3L21 8m0-5v5h-5m5 4a9 9 0 0 1-15.7 6.3L3 16m5 0H3v5"/>'
};

const icon = (n, s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || IC.award}</svg>`;
export const escapeHtml = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const plural = (n, s, p) => (n === 1 ? s : (p || `${s}s`));
const isVisit = (c) => { const x = String(c || "").toLowerCase().trim(); return x === "movie" || x === "after 10pm"; };
const isAdminUser = (u) => Boolean(u && u.emailVerified === true && ADMINS.includes(String(u.email || "").toLowerCase().trim()));
const dateToMonth = (d, fb = "") => (typeof d === "string" && /^\d{4}-\d{2}/.test(d.trim()) && MONTHS[parseInt(d.trim().split("-")[1], 10) - 1]) || fb;
const normMonth = (raw) => { const s = String(raw || "").trim(); return s ? (MONTHS.find((m) => m.toLowerCase() === s.slice(0, 3).toLowerCase()) || s) : ""; };

export function openExternal(url) {
  try {
    const u = new URL(String(url), window.location.href);
    if (u.protocol === "https:" || u.protocol === "http:") window.open(u.href, "_blank", "noopener,noreferrer");
  } catch (_) {}
}

function loadInitialData() {
  try {
    const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(p) && p.length && Array.isArray(p[0].data)) return p;
  } catch (_) {}
  return structuredClone(DEFAULT_DATA);
}

const state = {
  sheetData: loadInitialData(), activeTab: "overview", searchQuery: "",
  categoryFilter: "ALL", genreFilter: "ALL", monthFilter: "ALL",
  questFilter: "all", unlockedFilter: "ALL",
  currentUser: null, isAdmin: false, authLoading: false, isSyncing: false,
  dataSource: "local", modal: null, addFormGotSnacks: false, updateAvailable: null
};

let fbPromise = null, toastTimer = null;

function showToast(msg, ok = false) {
  const root = document.getElementById("toast-root");
  if (!root) return;
  if (toastTimer) clearTimeout(toastTimer);
  root.innerHTML = `<div class="toast" role="status"><span class="toast-dot${ok ? " ok" : ""}"></span><span>${escapeHtml(msg)}</span></div>`;
  toastTimer = setTimeout(() => { root.innerHTML = ""; toastTimer = null; }, 3600);
}

function loadScript(src) {
  return new Promise((res, rej) => {
    const ex = document.querySelector(`script[src="${src}"]`);
    if (ex) return ex.dataset.ok === "1" ? res() : (ex.addEventListener("load", res, { once: true }), ex.addEventListener("error", rej, { once: true }));
    const s = Object.assign(document.createElement("script"), { src, async: true });
    s.onload = () => { s.dataset.ok = "1"; res(); };
    s.onerror = () => rej(new Error(src));
    document.head.appendChild(s);
  });
}

async function ensureFirebaseAuth() {
  if (fbPromise) return fbPromise;
  fbPromise = (async () => {
    await loadScript("https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js");
    await loadScript("https://www.gstatic.com/firebasejs/10.8.0/firebase-auth-compat.js");
    if (!window.firebase.apps || !window.firebase.apps.length) window.firebase.initializeApp(FB_CFG);
    const auth = window.firebase.auth();
    auth.onAuthStateChanged((u) => {
      state.currentUser = u || null; state.isAdmin = isAdminUser(u); state.authLoading = false;
      try { if (state.isAdmin) localStorage.setItem(ADMIN_HINT_KEY, "1"); else if (!u) localStorage.removeItem(ADMIN_HINT_KEY); } catch (_) {}
      render();
      if (state.modal && state.modal.type === "admin") renderModal();
    });
    return auth;
  })().catch((e) => { fbPromise = null; throw e; });
  return fbPromise;
}

async function handleGoogleSignIn() {
  try {
    state.authLoading = true; renderModal();
    const auth = await ensureFirebaseAuth();
    const prov = new window.firebase.auth.GoogleAuthProvider();
    prov.setCustomParameters({ prompt: "select_account" });
    const res = await auth.signInWithPopup(prov);
    if (res && res.user) {
      state.currentUser = res.user; state.isAdmin = isAdminUser(res.user);
      if (state.isAdmin) { try { localStorage.setItem(ADMIN_HINT_KEY, "1"); } catch (_) {} showToast(`Admin unlocked: ${res.user.displayName || res.user.email}`, true); closeModal(); }
      else showToast(`Signed in as ${res.user.email} (View-Only Mode)`);
    }
  } catch (e) { console.error("Sign-in error:", e); showToast("Sign-in cancelled or failed."); }
  finally { state.authLoading = false; render(); if (state.modal && state.modal.type === "admin") renderModal(); }
}

async function handleSignOut() {
  try {
    await (await ensureFirebaseAuth()).signOut();
    state.currentUser = null; state.isAdmin = false;
    try { localStorage.removeItem(ADMIN_HINT_KEY); } catch (_) {}
    showToast("Signed out. Admin editing locked."); closeModal(); render();
  } catch (_) { showToast("Sign-out failed."); }
}

async function fetchLiveCloudData(silent = true) {
  if (!silent && !state.isAdmin) { showToast("Admin sign-in required."); state.modal = { type: "admin" }; return renderModal(); }
  try {
    const r = await fetch(`${RTDB_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    const d = await r.json();
    if (Array.isArray(d) && d.length && Array.isArray(d[0].data)) {
      state.sheetData = d; state.dataSource = "cloud";
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); } catch (_) {}
      render();
      if (!silent) showToast("Synced latest data from cloud.", true);
    }
  } catch (_) { if (!silent) showToast("Cloud refresh failed; using local cache."); }
}

async function saveState(newData) {
  if (!state.isAdmin || !state.currentUser) { showToast("Editing locked. Sign in as an authorized Google admin."); return false; }
  state.sheetData = newData;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(newData)); } catch (_) {}
  state.isSyncing = true; render();
  try {
    const put = (tok) => fetch(`${RTDB_URL}?auth=${encodeURIComponent(tok)}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newData) });
    let r = await put(await state.currentUser.getIdToken());
    if (r.status === 401 || r.status === 403) r = await put(await state.currentUser.getIdToken(true));
    state.isSyncing = false;
    if (r.ok) { state.dataSource = "cloud"; render(); return true; }
    showToast(`Saved locally; cloud write rejected (HTTP ${r.status}).`); render(); return false;
  } catch (_) { state.isSyncing = false; showToast("Saved locally; cloud sync unreachable."); render(); return false; }
}

function recalculateMetrics(rows) {
  const hi = rows.findIndex((x) => x && x.row && String(x.row[1] || "").trim().toLowerCase() === "date");
  if (hi === -1) return rows;
  const mmap = Object.fromEntries(MONTHS.map((m) => [m, 0]));
  const gc = { action: 0, animation: 0, comedy: 0, drama: 0, horror: 0 };
  let movies = 0, food = 0;
  for (let i = hi + 1; i < rows.length; i++) {
    const r = rows[i] && rows[i].row; if (!r) continue;
    const dt = String(r[1] || "").trim(), cat = String(r[2] || "").trim().toLowerCase(), act = String(r[3] || "").trim(), gen = String(r[4] || "").trim(), snk = String(r[5] || "").trim();
    if (!dt && !cat && !act && !gen) continue;
    if (cat === "movie" || cat === "after 10pm") {
      movies++;
      const m = dateToMonth(dt, normMonth(r[0]));
      if (m in mmap) mmap[m]++;
      gen.toLowerCase().split(",").map((s) => s.trim()).forEach((g) => { if (g in gc) gc[g]++; });
      if (snk) food++;
    } else if (cat === "food" || cat === "concessions") food++;
  }
  const activeMo = Object.values(mmap).filter((v) => v > 0).length;
  const rules = [
    ["platinum", `${movies}/25`], ["comeback", `${activeMo}/12`], ["snacker", `${food}/30`],
    ["action-packed 10x", `${gc.action}/10`], ["action-packed 20x", `${gc.action}/20`],
    ["pixel perfect 4x", `${gc.animation}/4`], ["pixel perfect 10x", `${gc.animation}/10`], ["pixel perfect 20x", `${gc.animation}/20`],
    ["silly goose 10x", `${gc.comedy}/10`], ["silly goose 20x", `${gc.comedy}/20`],
    ["drama kid 4x", `${gc.drama}/4`], ["drama kid 10x", `${gc.drama}/10`],
    ["blood thirsty 10x", `${gc.horror}/10`], ["blood thirsty 20x", `${gc.horror}/20`]
  ];
  rows.forEach((it) => {
    if (!it || !it.row) return;
    const m = String(it.row[3] || "").trim();
    if (m in mmap) it.row[4] = mmap[m];
    const t = String(it.row[1] || "").toLowerCase();
    for (const [k, v] of rules) if (t.includes(k)) { it.row[2] = v; break; }
  });
  return rows;
}

const getSnacks = (e) => [...(e.snacks ? e.snacks.split(",").map((s) => s.trim()).filter(Boolean) : []), ...(e.linkedSnacks || []).map((s) => s.label)];

function computeMetrics() {
  const rows = (state.sheetData && state.sheetData[0] && Array.isArray(state.sheetData[0].data)) ? state.sheetData[0].data : [];
  const hi = rows.findIndex((x) => x && x.row && String(x.row[1] || "").trim().toLowerCase() === "date");
  const log = [];
  let curMo = "Jan", lastV = null;
  if (hi !== -1) {
    for (let i = hi + 1; i < rows.length; i++) {
      const it = rows[i]; if (!it || !it.row) continue;
      const r = it.row, date = String(r[1] || "").trim(), mExp = normMonth(r[0]) || dateToMonth(date);
      if (mExp) curMo = mExp;
      const category = String(r[2] || "").trim(), activity = String(r[3] || "").trim(), genre = String(r[4] || "").trim(), snacks = String(r[5] || "").trim();
      if (!date && !category && !activity && !genre) continue;
      const e = { index_: it.index_, month: mExp || curMo, date, category, activity, genre, snacks, linkedSnacks: [] };
      const c = category.toLowerCase();
      if (isVisit(category)) { lastV = e; log.push(e); continue; }
      if ((c === "food" || c === "concessions") && lastV && (!date || date === lastV.date)) {
        const detail = genre || (GEN_FOOD.includes(activity.toLowerCase()) ? "" : activity);
        lastV.linkedSnacks.push({ index_: it.index_, label: detail || "Snacks", detail }); continue;
      }
      log.push(e);
    }
  }

  const mmap = Object.fromEntries(MONTHS.map((m) => [m, 0]));
  let visits = 0, late = 0, fees = 0, offers = 0, food = 0;
  const gCnt = {}, sCnt = {};
  const tally = (raw) => {
    if (!raw) return;
    const cl = raw.toLowerCase().trim();
    const n = cl.includes("milk dud") ? "Milk Duds" : cl.includes("m&m") ? "M&M's" : cl.includes("gummi") ? "Lifesaver Gummies" : (cl.includes("preztel") || cl.includes("pretzel")) ? "Pretzel Bites" : cl.includes("snack pack") ? "Snack Pack" : raw.trim();
    sCnt[n] = (sCnt[n] || 0) + 1;
  };
  log.forEach((e) => {
    const c = e.category.toLowerCase();
    if (c === "movie" || c === "after 10pm") {
      visits++; if (c === "after 10pm") late++;
      const m = dateToMonth(e.date, normMonth(e.month)); if (m in mmap) mmap[m]++;
      if (e.genre) e.genre.split(",").map((g) => g.trim()).filter(Boolean).forEach((g) => { gCnt[g] = (gCnt[g] || 0) + 1; });
    } else if (c === "movie club fee") fees++;
    else if (c === "offer") offers++;
    else if (c === "food" || c === "concessions") { food++; tally(e.genre || (GEN_FOOD.includes(e.activity.toLowerCase()) ? "" : e.activity)); }
    e.linkedSnacks.forEach((s) => { food++; tally(s.detail); });
    if (e.snacks) { food++; e.snacks.split(",").map((s) => s.trim()).filter(Boolean).forEach(tally); }
  });
  if (!visits) rows.forEach((it) => { const m = it && it.row && String(it.row[3] || "").trim(); if (m in mmap && !Number.isNaN(Number(it.row[4]))) mmap[m] = Number(it.row[4]); });

  const monthly = MONTHS.map((month) => ({ month, movies: mmap[month] || 0 }));
  const totalMovies = monthly.reduce((s, x) => s + x.movies, 0);
  const peak = monthly.reduce((a, b) => (b.movies > a.movies ? b : a), { month: "Jan", movies: 0 });
  const activeMo = monthly.filter((x) => x.movies > 0).length;
  const genres = Object.entries(gCnt).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  const maxG = genres.length ? genres[0].count : 0;
  const topGenres = genres.filter((g) => g.count === maxG);
  const snacks = Object.entries(sCnt).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  const tier = totalMovies >= 25 ? { label: "Platinum", css: "tier-platinum" } : totalMovies >= 12 ? { label: "Movie Club Pro", css: "tier-pro" } : totalMovies >= 1 ? { label: "Movie Club", css: "tier-club" } : { label: "Movie Rewards", css: "tier-rewards" };

  const gLow = Object.fromEntries(genres.map((g) => [g.name.toLowerCase(), g.count]));
  const allBadges = BADGES.map(([si, title, desc, cat, ic, tgt, ref, earned], idx) => {
    let cur = earned ? tgt : 0, badgeGenre = null;
    if (ref && ref.startsWith("g:")) { badgeGenre = ref.slice(2); cur = gLow[badgeGenre.toLowerCase()] || 0; }
    else if (ref === "m:movies") cur = totalMovies;
    else if (ref === "m:concessions") cur = food;
    else if (ref === "m:months") cur = activeMo;
    const done = Boolean(earned) || (tgt > 0 && cur >= tgt);
    const pct = done ? 100 : (tgt > 0 ? Math.min(100, Math.round((cur / tgt) * 100)) : 0);
    return { id: `b-${idx}`, section: SECTIONS[si], title, description: desc, category: cat, icon: ic, badgeGenre, target: tgt, current: done ? Math.max(cur, tgt) : cur, pct, progressText: done ? (tgt > 1 ? `${Math.max(cur, tgt)}/${tgt}` : "Unlocked") : `${cur}/${tgt}`, isCompleted: done };
  });

  return {
    log, monthly, totalMovies, late, peak, activeMo, fees, offers, genres, maxG, topGenres, food, snacks,
    champSnack: snacks[0] || null, tier,
    activeQuests: allBadges.filter((b) => !b.isCompleted).sort((a, b) => b.pct - a.pct),
    unlocked: allBadges.filter((b) => b.isCompleted),
    cats: Array.from(new Set(log.flatMap((a) => [...(a.category ? [a.category] : []), ...(getSnacks(a).length ? ["Food"] : [])]))),
    platPct: Math.min(100, Math.round((totalMovies / 25) * 100)), platRem: Math.max(0, 25 - totalMovies),
    snkPct: Math.min(100, Math.round((food / 30) * 100)), snkRem: Math.max(0, 30 - food),
    moPct: Math.min(100, Math.round((activeMo / 12) * 100)), moRem: Math.max(0, 12 - activeMo),
    avgMo: activeMo > 0 ? (totalMovies / activeMo).toFixed(1) : "0.0",
    attach: totalMovies > 0 ? Math.round((food / totalMovies) * 100) : 0
  };
}

function filterLog(log) {
  const q = state.searchQuery.trim().toLowerCase();
  return log.filter((it) => {
    if (q && !`${it.activity} ${it.genre} ${it.category} ${it.date} ${getSnacks(it).join(" ")}`.toLowerCase().includes(q)) return false;
    if (state.categoryFilter !== "ALL") { const t = state.categoryFilter.toLowerCase(); if (it.category.toLowerCase() !== t && !(t === "food" && getSnacks(it).length)) return false; }
    if (state.genreFilter !== "ALL" && !it.genre.toLowerCase().split(",").map((s) => s.trim()).includes(state.genreFilter.toLowerCase())) return false;
    if (state.monthFilter !== "ALL" && !normMonth(it.month).toLowerCase().startsWith(state.monthFilter.toLowerCase())) return false;
    return true;
  });
}

function catBadge(cat) {
  const raw = String(cat || "").trim(), c = raw.toLowerCase();
  const map = { movie: ["movie", "film", "Movie"], "after 10pm": ["late", "sparkles", "Late Night"], food: ["food", "popcorn", "Concessions"], concessions: ["food", "popcorn", "Concessions"], "movie club fee": ["fee", "ticket", "Club Fee"], offer: ["offer", "award", "Offer"], cancel: ["cancel", "x", "Cancelled"] };
  const hit = map[c];
  return hit ? `<span class="badge badge-${hit[0]}">${icon(hit[1], 11)} ${hit[2]}</span>` : `<span class="badge badge-neutral">${escapeHtml(raw || "Other")}</span>`;
}

function questCard(q, unlocked = false) {
  const near = !unlocked && q.pct >= 75, rem = Math.max(0, q.target - q.current);
  const footL = unlocked ? `<span class="badge badge-fee">${icon("check", 11)} Unlocked</span>` : `<span class="${near ? "gold-tx" : "muted"}">${near ? `Near unlock (${rem} left)` : `${rem} more needed`}</span>`;
  return `<article class="quest-card${unlocked ? " is-unlocked" : near ? " is-near" : ""}"><div><div class="quest-top"><div class="quest-head"><span class="quest-icon">${icon(q.icon, 16)}</span><div><div class="quest-kicker${unlocked ? " gold-tx" : ""}">${escapeHtml(unlocked ? q.section : (q.badgeGenre ? `${q.badgeGenre} Quest` : q.section))}</div><h3 class="quest-title">${escapeHtml(q.title)}</h3></div></div><span class="quest-score${unlocked ? " unlocked" : ""}">${escapeHtml(q.progressText)}</span></div><p class="quest-desc">${escapeHtml(q.description)}</p></div><div><div class="progress-track"><div class="progress-fill ${unlocked ? "fill-grn" : near ? "fill-gold" : "fill-cg"}" style="width:${unlocked ? 100 : q.pct}%"></div></div><div class="quest-foot">${footL}<button type="button" class="link-btn" data-action="quest-drill" data-genre="${escapeHtml(q.badgeGenre || "")}" data-cat="${escapeHtml(q.category)}" data-title="${escapeHtml(q.title)}">Filter Log ${icon("upRight", 12)}</button></div></div></article>`;
}

// Auto-scaled SVG Monthly Bar Chart: maxVal = Math.max(8, peak + 2)
function monthlyChart(monthly, peak) {
  const maxVal = Math.max(8, peak.movies + 2), bot = 172, H = 154;
  const ticks = Array.from(new Set([0, Math.round(maxVal * .25), Math.round(maxVal * .5), Math.round(maxVal * .75), maxVal])).sort((a, b) => a - b);
  const grid = ticks.map((v) => { const y = (bot - (v / maxVal) * H).toFixed(1); return `<g><line x1="32" y1="${y}" x2="664" y2="${y}" stroke="rgba(148,163,184,.12)" stroke-dasharray="4 4"/><text x="24" y="${(+y + 3.5).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="10" font-family="ui-monospace,monospace">${v}</text></g>`; }).join("");
  const bars = monthly.map((d, i) => {
    const x = 46 + i * 51, h = d.movies > 0 ? Math.min(H, (d.movies / maxVal) * H) : 4, y = (bot - h).toFixed(1), isPk = d.movies > 0 && d.movies === peak.movies;
    const tip = `${MFULL[d.month] || d.month} 2026: ${d.movies} ${plural(d.movies, "film")}`;
    return `<g class="chart-bar-group" data-action="filter-month" data-month="${d.month}" tabindex="0" role="button" aria-label="${escapeHtml(tip)}"><title>${escapeHtml(tip)} — Click to filter</title><rect class="chart-bar-hit" x="${x - 7}" y="10" width="48" height="170" rx="7" fill="transparent"/><rect class="chart-bar-rect" x="${x}" y="${y}" width="34" height="${h.toFixed(1)}" rx="5" fill="url(#${d.movies ? (isPk ? "bPk" : "bRed") : "bDim"})"/>${d.movies ? `<text x="${x + 17}" y="${(+y - 6).toFixed(1)}" text-anchor="middle" fill="${isPk ? "#fcd34d" : "#f8fafc"}" font-size="11" font-weight="800">${d.movies}</text>` : ""}<text x="${x + 17}" y="191" text-anchor="middle" fill="${isPk ? "#fcd34d" : d.movies ? "#cbd5e1" : "#475569"}" font-size="11" font-weight="${isPk ? 800 : 600}">${d.month}</text></g>`;
  }).join("");
  return `<div class="card"><div class="card-header"><div><h2 class="card-title">${icon("chart", 17)} Monthly Visits (Auto-Scale Y-Axis)</h2><p class="card-subtitle">2026 monthly screenings • Click any bar to filter Activity Log</p></div><span class="chart-pill">Peak: ${peak.month} (${peak.movies} ${plural(peak.movies, "film")}) • 0–${maxVal}</span></div><div class="mt"><svg class="chart-svg" viewBox="0 0 680 202" role="img" aria-label="2026 monthly movie visits"><defs><linearGradient id="bRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f43f5e"/><stop offset="100%" stop-color="#b91c1c"/></linearGradient><linearGradient id="bPk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#d97706"/></linearGradient><linearGradient id="bDim" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>${grid}${bars}</svg></div><div class="chart-footer"><div class="legend-group"><span class="legend-item"><span class="legend-swatch" style="background:#e50914"></span>Screenings</span><span class="legend-item"><span class="legend-swatch" style="background:#f59e0b"></span>Peak Month</span><span class="legend-item"><span class="legend-swatch" style="background:#334155"></span>None</span></div><span>Click a month bar to filter</span></div></div>`;
}

function renderOverview(m) {
  const kpi = (cls, lbl, ic, valHtml, meta, pct, fill, fL, fR, extra = "") => `<article class="kpi-card ${cls}"${extra}><div class="kpi-label"><span>${lbl}</span>${icon(ic, 14)}</div><div class="kpi-value">${valHtml}</div><div class="kpi-meta">${escapeHtml(meta)}</div><div class="progress-track"><div class="progress-fill ${fill}" style="width:${pct}%"></div></div><div class="kpi-foot"><span>${escapeHtml(fL)}</span><strong>${escapeHtml(fR)}</strong></div></article>`;
  const recent = m.log.filter((e) => isVisit(e.category)).slice(-5).reverse().map((e) => {
    const snk = getSnacks(e), sub = [e.date || e.month, e.genre || null].filter(Boolean).join(" • ") + (snk.length ? ` • 🍿 ${snk.join(", ")}` : "");
    return `<div class="recent-row" data-action="go-tab" data-tab="log" role="button" tabindex="0"><div class="recent-main"><div class="recent-title">${escapeHtml(e.activity || "Movie Visit")}</div><div class="recent-sub">${escapeHtml(sub)}</div></div>${catBadge(e.category)}</div>`;
  }).join("") || '<div class="empty-state">No movie screenings logged yet.</div>';
  const ranks = m.snacks.slice(0, 4).map((s, i) => `<div class="snack-rank-row"><span><span class="snack-rank-num">#${i + 1}</span>${escapeHtml(s.name)}</span><span class="snack-rank-val">${s.count}x</span></div>`).join("");

  return `<section class="kpi-grid" aria-label="Key Metrics">
${kpi("kpi-crimson", "Films Watched", "film", `<span class="val-crimson">${m.totalMovies}</span>`, m.platRem === 0 ? "Platinum tier unlocked" : `${m.platRem} ${plural(m.platRem, "film")} to Platinum`, m.platPct, "fill-cg", `${m.totalMovies}/25 Platinum`, `${m.late} late-night`)}
${kpi("kpi-gold", "Peak Month", "star", `<span class="val-gold">${m.peak.movies}</span>`, `${MFULL[m.peak.month] || m.peak.month} 2026 • Auto-scaled`, 100, "fill-gold", "Highest cadence", `${m.avgMo}/mo avg`, ` data-action="filter-month" data-month="${m.peak.month}" style="cursor:pointer"`)}
${kpi("kpi-sky", "Active Months", "flame", `${m.activeMo}<span class="kpi-denom">/12</span>`, m.moRem === 0 ? "Full year complete!" : `${m.moRem} ${plural(m.moRem, "month")} remaining`, m.moPct, "fill-ind", "Active months", `${m.moPct}% of year`)}
${kpi("kpi-emerald", "Concessions", "popcorn", `<span class="val-emerald">${m.food}</span><span class="kpi-denom">/30</span>`, m.snkRem === 0 ? "Repeat Snacker 30x achieved!" : `${m.snkRem} more ${plural(m.snkRem, "order")} to 30x`, m.snkPct, "fill-grn", "Attach rate", `${m.attach}%`)}
</section>
<section class="overview-main-grid">${monthlyChart(m.monthly, m.peak)}
<div class="card"><div class="card-header"><div><h2 class="card-title">${icon("film", 17)} Recent Activity Log</h2><p class="card-subtitle">Latest logged screenings &amp; snacks</p></div><button type="button" class="btn btn-sm" data-action="go-tab" data-tab="log">All (${m.log.length})</button></div><div class="recent-list mt-sm">${recent}</div></div></section>
<section class="overview-sub-grid">
<div class="card flex-col-between"><div><div class="card-header"><div><h2 class="card-title">${icon("popcorn", 17)} Concession Treats</h2><p class="card-subtitle">Top snacks across ${m.food} ${plural(m.food, "order")}</p></div><span class="badge badge-food">${m.food} Orders</span></div>
${m.champSnack ? `<div class="champ-box"><div class="champ-label">${icon("star", 12)} #1 Most Ordered Snack</div><div class="champ-row"><span class="champ-name">${escapeHtml(m.champSnack.name)}</span><span class="champ-count">${m.champSnack.count}x</span></div></div>` : ""}
<div class="snack-ranks mt-sm">${ranks || '<div class="empty-state">No snacks logged yet.</div>'}</div></div>
<button type="button" class="btn btn-gold w100 mt" data-action="filter-food">View All Concession Logs ${icon("upRight", 14)}</button></div>
<div class="card"><div class="card-header"><div><h2 class="card-title">${icon("trophy", 17)} Spotlight Quests</h2><p class="card-subtitle">Closest active challenges to unlock</p></div><button type="button" class="link-btn" data-action="go-tab" data-tab="credits">All ${m.activeQuests.length} Quests ${icon("upRight", 13)}</button></div>
<div class="quest-grid mt">${m.activeQuests.slice(0, 6).map((q) => questCard(q, false)).join("")}</div></div></section>`;
}

function renderLogResults(filtered, total) {
  const hasF = state.categoryFilter !== "ALL" || state.genreFilter !== "ALL" || state.monthFilter !== "ALL" || state.searchQuery.trim() !== "";
  const sum = `<div class="log-summary-bar"><span>Showing <strong>${filtered.length}</strong> of ${total} activities</span>${hasF ? '<button type="button" class="link-btn" data-action="reset-filters">Reset Filters</button>' : ""}</div>`;
  if (!filtered.length) return `${sum}<div class="card empty-state">No activities match your filters. Try clearing your search or filters.</div>`;
  const chips = (e) => [...(e.genre ? e.genre.split(",").map((x) => x.trim()).filter(Boolean) : []).map((x) => `<span class="chip">${escapeHtml(x)}</span>`), ...getSnacks(e).map((x) => `<span class="chip chip-snack">🍿 ${escapeHtml(x)}</span>`)].join("");
  const rows = filtered.map((e) => {
    const act = state.isAdmin ? `<button type="button" class="icon-action" aria-label="Edit" data-action="open-edit" data-index="${e.index_}">${icon("edit", 14)}</button><button type="button" class="icon-action del" aria-label="Delete" data-action="open-delete" data-index="${e.index_}">${icon("trash", 14)}</button>` : '<span class="dim">—</span>';
    return `<tr><td class="cell-date">${e.date ? escapeHtml(e.date) : `<em>With visit (${escapeHtml(e.month)})</em>`}</td><td>${catBadge(e.category)}</td><td class="cell-title">${escapeHtml(e.activity || "N/A")}</td><td><div class="chips-wrap">${chips(e) || '<span class="dim">—</span>'}</div></td><td style="text-align:right;white-space:nowrap">${act}</td></tr>`;
  }).join("");
  const cards = filtered.map((e) => {
    const ch = chips(e);
    return `<article class="timeline-card"><div class="timeline-card-top"><span class="cell-date">${escapeHtml(e.date || e.month)}</span>${catBadge(e.category)}</div><div class="timeline-card-title">${escapeHtml(e.activity || "N/A")}</div>${ch ? `<div class="chips-wrap">${ch}</div>` : ""}${state.isAdmin ? `<div class="timeline-card-actions"><button type="button" class="btn btn-sm" data-action="open-edit" data-index="${e.index_}">${icon("edit", 13)} Edit</button><button type="button" class="btn btn-sm btn-danger" data-action="open-delete" data-index="${e.index_}">${icon("trash", 13)} Delete</button></div>` : ""}</article>`;
  }).join("");
  return `${sum}<div class="card log-table-wrap"><table class="log-table"><thead><tr><th>Date</th><th>Category</th><th>Activity / Film Title</th><th>Genre &amp; Concessions</th><th style="text-align:right">Actions</th></tr></thead><tbody>${rows}</tbody></table></div><div class="log-cards" aria-label="Activity Timeline">${cards}</div>`;
}

function renderLog(m) {
  const opt = (arr, cur) => arr.map(([v, l]) => `<option value="${escapeHtml(v)}"${cur === v ? " selected" : ""}>${escapeHtml(l)}</option>`).join("");
  return `<div class="card log-controls"><div class="search-row"><div class="search-box"><span class="search-icon">${icon("search", 15)}</span><input id="logSearchInput" class="input search-input" type="search" placeholder="Search title, genre, snacks, date…" value="${escapeHtml(state.searchQuery)}" aria-label="Search activities">${state.searchQuery ? `<button type="button" class="search-clear" data-action="clear-search" aria-label="Clear">${icon("x", 14)}</button>` : ""}</div>${state.isAdmin ? `<button type="button" class="btn btn-primary" data-action="open-add">${icon("plus", 15)} Log Visit</button>` : ""}</div>
<div class="filter-row"><select id="logCategoryFilter" class="select filter-select" aria-label="Category"><option value="ALL">All Categories</option>${opt(m.cats.map((c) => [c, c]), state.categoryFilter)}</select><select id="logGenreFilter" class="select filter-select" aria-label="Genre"><option value="ALL">All Genres</option>${opt(m.genres.map((g) => [g.name, `${g.name} (${g.count})`]), state.genreFilter)}</select><select id="logMonthFilter" class="select filter-select" aria-label="Month"><option value="ALL">All Months</option>${opt(MONTHS.map((x) => [x, x]), state.monthFilter)}</select></div></div>
<div id="logResultsMount" style="display:flex;flex-direction:column;gap:12px">${renderLogResults(filterLog(m.log), m.log.length)}</div>`;
}

function renderCredits(m) {
  const qs = m.activeQuests.filter((q) => state.questFilter === "genre" ? q.category === "genre" : state.questFilter === "special" ? q.category === "special" : state.questFilter === "near" ? q.pct >= 50 : true);
  const pills = [["all", `All (${m.activeQuests.length})`], ["genre", `Genre (${m.activeQuests.filter((q) => q.category === "genre").length})`], ["special", `XD & Special (${m.activeQuests.filter((q) => q.category === "special").length})`], ["near", "Halfway+"]].map(([k, l]) => `<button type="button" class="filter-pill${state.questFilter === k ? " active" : ""}" data-action="quest-filter" data-filter="${k}">${l}</button>`).join("");
  const gBars = m.genres.map((g) => `<div class="genre-row" data-action="filter-genre" data-genre="${escapeHtml(g.name)}" role="button" tabindex="0"><div class="genre-meta"><strong>${escapeHtml(g.name)}</strong><span class="muted">${g.count} ${plural(g.count, "title")} (${m.totalMovies ? Math.round((g.count / m.totalMovies) * 100) : 0}%)</span></div><div class="progress-track" style="margin-top:0"><div class="progress-fill fill-red" style="width:${m.maxG ? Math.round((g.count / m.maxG) * 100) : 0}%"></div></div></div>`).join("");
  const tile = (l, v, s) => `<div class="insight-tile"><div class="insight-label">${l}</div><div class="insight-value">${escapeHtml(v)}</div><div class="insight-sub">${escapeHtml(s)}</div></div>`;
  return `<section class="card"><div class="card-header"><div><h2 class="card-title">${icon("ticket", 17)} Movie Club Credits &amp; Insights</h2><p class="card-subtitle">Live 2026 renewals, reward offers &amp; viewing cadence</p></div><span class="tier-pill ${m.tier.css}">${icon("star", 11)} ${escapeHtml(m.tier.label)}</span></div>
<div class="insights-grid">${tile("Club Renewals", m.fees, "Monthly credits earned")}${tile("Reward Offers", m.offers, "Bonus promos logged")}${tile("Viewing Cadence", `${m.avgMo}/mo`, `Across ${m.activeMo} active ${plural(m.activeMo, "month")}`)}${tile("Top Genre", m.topGenres.map((g) => g.name).join(" & ") || "N/A", `${m.attach}% snack attach rate`)}</div></section>
<section class="card"><div class="card-header"><div><h2 class="card-title">${icon("trophy", 17)} Active Milestone Quests (${m.activeQuests.length})</h2><p class="card-subtitle">Closest to unlock • ${m.unlocked.length} earned</p></div><div class="pill-bar">${pills}</div></div><div class="quest-grid mt">${qs.length ? qs.map((q) => questCard(q, false)).join("") : '<div class="empty-state">No active quests match this filter.</div>'}</div></section>
<section class="card"><div class="card-header"><div><h2 class="card-title">${icon("chart", 17)} Genre Distribution</h2><p class="card-subtitle">Click any genre bar to filter Activity Log</p></div><span class="badge badge-neutral">${m.genres.length} Genres</span></div><div class="genre-list mt-sm">${gBars || '<div class="empty-state">No genres logged yet.</div>'}</div></section>`;
}

function renderUnlocked(m) {
  const pills = ["ALL", ...SECTIONS].map((s) => { const n = s === "ALL" ? m.unlocked.length : m.unlocked.filter((b) => b.section === s).length; return `<button type="button" class="filter-pill${state.unlockedFilter === s ? " active-gold" : ""}" data-action="unlocked-filter" data-filter="${escapeHtml(s)}">${escapeHtml(s === "ALL" ? `All Unlocked (${n})` : `${s} (${n})`)}</button>`; }).join("");
  const vis = m.unlocked.filter((b) => state.unlockedFilter === "ALL" || b.section === state.unlockedFilter);
  return `<section class="card" id="cinemarkUnlockedTabPanel"><div class="card-header"><div><h2 class="card-title">${icon("check", 18)} Unlocked Trophy Case (${m.unlocked.length})</h2><p class="card-subtitle">All earned Cinemark achievements by official category</p></div><button type="button" class="btn btn-sm" data-action="go-tab" data-tab="credits">Active Quests (${m.activeQuests.length})</button></div><div class="pill-bar mt-sm">${pills}</div></section>
<section class="quest-grid">${vis.length ? vis.map((b) => questCard(b, true)).join("") : '<div class="card empty-state">No unlocked badges in this section yet.</div>'}</section>`;
}

function render() {
  const root = document.getElementById("app"); if (!root) return;
  const m = computeMetrics();
  const tabs = [["overview", "Overview", "Overview", "chart", null], ["log", "Activity Log", "Log", "film", m.log.length], ["credits", "Credits", "Credits", "ticket", m.activeQuests.length], ["unlocked", "Unlocked", "Unlocked", "check", m.unlocked.length]];
  const dTabs = tabs.map(([id, dl, , , n]) => `<button type="button" class="desktop-tab${state.activeTab === id ? " active" : ""}" data-action="go-tab" data-tab="${id}" aria-current="${state.activeTab === id ? "page" : "false"}">${dl}${n !== null ? `<span class="tab-count">${n}</span>` : ""}</button>`).join("");
  const mTabs = tabs.map(([id, , ml, ic, n]) => `<button type="button" class="mobile-tab${state.activeTab === id ? " active" : ""}" data-action="go-tab" data-tab="${id}" data-mobile-tab="${id}" aria-current="${state.activeTab === id ? "page" : "false"}"><span class="mobile-tab-icon">${icon(ic, 19)}${n !== null ? `<span class="mobile-tab-badge">${n}</span>` : ""}</span><span>${ml}</span></button>`).join("");
  const panel = state.activeTab === "overview" ? renderOverview(m) : state.activeTab === "log" ? renderLog(m) : state.activeTab === "credits" ? renderCredits(m) : renderUnlocked(m);
  const banner = state.updateAvailable ? `<div class="update-banner"><span>New version <strong>v${escapeHtml(state.updateAvailable)}</strong> is ready.</span><button type="button" class="btn btn-sm btn-gold" data-action="reload-now">Reload</button></div>` : "";

  root.innerHTML = `<header class="topbar"><div class="topbar-inner"><div class="topbar-left"><a href="../?tab=other" id="back-to-theater" class="back-link" aria-label="Back to Brian's Theater">${icon("left", 14)}<span class="back-link-text">Brian's Theater</span></a><div class="brand-lockup"><h1 class="brand-title">CINEMARK <span class="brand-year">2026</span></h1><span class="tier-pill topbar-tier-desktop ${m.tier.css}">${icon("star", 10)} ${escapeHtml(m.tier.label)}</span></div></div><nav class="desktop-tabs" aria-label="Primary Navigation">${dTabs}</nav><div class="topbar-right">${state.isSyncing ? '<span class="sync-dot" title="Syncing"></span>' : ""}${state.isAdmin ? `<button type="button" class="btn btn-primary btn-sm add-btn-desktop" data-action="open-add">${icon("plus", 14)} Log Visit</button>` : ""}<button type="button" id="adminLockBtn" class="admin-btn${state.isAdmin ? " is-admin" : ""}" data-action="open-admin" aria-label="${state.isAdmin ? "Admin Account" : "Admin Sign In"}">${icon(state.isAdmin ? "unlock" : "lock", 14)}<span class="admin-btn-label">Admin</span></button></div></div></header><main class="main-content">${banner}${panel}</main><nav id="cinemarkMobileBottomNav" class="mobile-bottom-nav" aria-label="Mobile Navigation">${mTabs}</nav>`;
}

const field = (id, lbl, html) => `<div class="form-field"><label for="${id}">${lbl}</label>${html}</div>`;

function renderModal() {
  const mount = document.getElementById("modal-root"); if (!mount) return;
  if (!state.modal) { mount.innerHTML = ""; return; }
  const { type, payload } = state.modal;
  const hdr = (ic, t) => `<div class="modal-header"><h3 class="modal-title">${icon(ic, 17)} ${t}</h3><button type="button" class="icon-action" data-action="close-modal" aria-label="Close">${icon("x", 18)}</button></div>`;
  let body = "";

  if (type === "admin") {
    const u = state.currentUser;
    const actions = u
      ? (state.isAdmin
        ? `<button type="button" class="btn btn-primary" data-action="open-add">${icon("plus", 15)} Log New Visit</button><button type="button" class="btn" data-action="refresh-cloud">${icon("sync", 15)} Sync From Cloud</button><button type="button" class="btn" data-action="export-json">${icon("dl", 15)} Export JSON Backup</button><button type="button" class="btn btn-danger" data-action="sign-out">Sign Out</button>`
        : `<button type="button" class="btn btn-danger" data-action="sign-out">Sign Out</button>`)
      : `<button type="button" id="googleSignInBtn" class="btn btn-primary" data-action="google-signin"${state.authLoading ? " disabled" : ""}>${state.authLoading ? "Signing in…" : "Sign In with Google"}</button>`;
    body = `${hdr(state.isAdmin ? "unlock" : "lock", "Admin Controls")}${u ? `<div class="admin-profile-card">${u.photoURL && /^https:\/\//i.test(u.photoURL) ? `<img class="admin-avatar" src="${escapeHtml(u.photoURL)}" alt="">` : ""}<div style="min-width:0"><div style="font-weight:800;font-size:.9rem">${escapeHtml(u.displayName || "Signed In")}</div><div class="muted" style="font-size:.76rem;overflow:hidden;text-overflow:ellipsis">${escapeHtml(u.email || "")}</div><div style="margin-top:4px">${state.isAdmin ? '<span class="badge badge-fee">Authorized Admin (Firebase Auth)</span>' : '<span class="badge badge-neutral">View-Only Account</span>'}</div></div></div><div class="form-stack">${actions}</div>`
      : `<p class="muted mt" style="font-size:.83rem">Public view is read-only. Sign in with an authorized Google admin account to add, edit, or delete visits using verified Firebase ID tokens.</p><div class="form-stack">${actions}</div>`}<div class="modal-footer"><span class="dim" style="font-size:.72rem;margin-right:auto">v${APP_VERSION} • ${escapeHtml(state.dataSource)}</span><button type="button" class="btn btn-sm" data-action="close-modal">Close</button></div>`;
  } else if (type === "add" || (type === "edit" && payload)) {
    const isEd = type === "edit", p = payload || {}, cat = p.category || "Movie", px = isEd ? "edit" : "add";
    const cOpts = ["Movie", "Food", "After 10pm", "Movie Club fee", "Offer", "Cancel"].map((o) => `<option value="${o}"${String(cat).toLowerCase() === o.toLowerCase() ? " selected" : ""}>${o}</option>`).join("");
    const snk = isVisit(cat) ? (isEd
      ? `<div class="snack-box"><label for="edit-snack-input" class="gold-tx" style="font-size:.74rem;font-weight:800">🍿 Snacks (comma separated)</label><input id="edit-snack-input" name="snacks" type="text" class="input" placeholder="Leave blank if none" value="${escapeHtml(p.snacks || "")}">${(p.linkedSnacks || []).length ? '<p id="merge-note" class="gold-tx" style="margin:0;font-size:.72rem">Linked concession rows merge cleanly on save.</p>' : ""}</div>`
      : `<div class="snack-box" id="snack-section"><div class="snack-toggle-row"><span class="gold-tx" style="font-size:.74rem;font-weight:800">🍿 Did you get snacks?</span><div style="display:flex;gap:6px"><button type="button" id="snack-yes" class="btn btn-sm${state.addFormGotSnacks ? " btn-gold" : ""}" data-action="toggle-add-snacks" data-val="1">Yes</button><button type="button" id="snack-no" class="btn btn-sm${!state.addFormGotSnacks ? " btn-primary" : ""}" data-action="toggle-add-snacks" data-val="0">No</button></div></div>${state.addFormGotSnacks ? `<input id="snack-input" name="snacks" type="text" class="input" placeholder="e.g., Pretzel Bites, Milk Duds" value="${escapeHtml(p.snacks || "")}">` : ""}</div>`) : "";
    body = `${hdr(isEd ? "edit" : "film", isEd ? "Edit Log Entry" : "Log New Cinema Activity")}<form id="${px}EntryForm" class="form-stack">${field(`${px}Category`, "Category", `<select id="${px}Category" name="category" class="select">${cOpts}</select>`)}${field(`${px}Date`, isEd ? "Date (auto-updates month)" : "Date", `<input id="${px}Date" name="date" type="date" class="input" value="${escapeHtml(p.date || (isEd ? "" : new Date().toISOString().split("T")[0]))}">`)}${field(`${px}Activity`, "Activity / Movie Title", `<input id="${px}Activity" name="activity" type="text" class="input" required placeholder="e.g., Gladiator II, Milk Duds" value="${escapeHtml(p.activity || "")}">`)}${field(`${px}Genre`, "Genre or Concession Details", `<input id="${px}Genre" name="genre" type="text" class="input" placeholder="e.g., Action, Adventure" value="${escapeHtml(p.genre || "")}">`)}${snk}<div class="modal-footer"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">${isEd ? "Save Changes" : "Save Entry"}</button></div></form>`;
  } else if (type === "delete" && payload) {
    body = `${hdr("trash", "Delete Activity Entry?")}<p class="muted mt" style="font-size:.84rem">Remove <strong>“${escapeHtml(payload.activity || "this item")}”</strong>? This immediately syncs to your Cinemark 2026 cloud log.</p><div class="modal-footer"><button type="button" class="btn" data-action="close-modal">Keep Entry</button><button type="button" class="btn btn-danger" data-action="confirm-delete">Yes, Delete</button></div>`;
  }
  mount.innerHTML = `<div class="modal-backdrop" data-action="backdrop-close"><div class="modal-panel" role="dialog" aria-modal="true">${body}</div></div>`;
}

function closeModal() { state.modal = null; renderModal(); }

async function insertActivity(e) {
  if (!state.isAdmin) return showToast("Adding entries requires admin sign-in.");
  const cl = structuredClone(state.sheetData), sh = cl[0];
  const maxI = sh.data.reduce((mx, d) => Math.max(mx, Number(d.index_) || 0), 0);
  const snk = isVisit(e.category) && e.snacks ? e.snacks.split(",").map((s) => s.trim()).filter(Boolean).join(", ") : null;
  sh.data.push({ index_: maxI + 1, row: [dateToMonth(e.date, MONTHS[new Date().getMonth()]) || null, e.date || null, e.category || null, e.activity.trim(), e.genre ? e.genre.trim() : null, snk, null, null] });
  sh.data = recalculateMetrics(sh.data);
  if (await saveState(cl)) showToast("New activity logged and synced!", true);
}

async function updateActivity(item, u) {
  if (!state.isAdmin) return showToast("Editing entries requires admin sign-in.");
  const cl = structuredClone(state.sheetData), sh = cl[0], t = sh.data.find((d) => d.index_ === item.index_);
  if (!t) return;
  const vis = isVisit(u.category), del = vis ? (item.linkedSnacks || []).map((s) => s.index_) : [];
  if (del.length) sh.data = sh.data.filter((d) => d.index_ === item.index_ || !del.includes(d.index_));
  t.row[0] = dateToMonth(u.date, normMonth(item.month)) || t.row[0] || null;
  t.row[1] = u.date || null; t.row[2] = u.category || null; t.row[3] = u.activity.trim();
  t.row[4] = u.genre ? u.genre.trim() : null;
  t.row[5] = vis && u.snacks ? u.snacks.split(",").map((s) => s.trim()).filter(Boolean).join(", ") : null;
  sh.data = recalculateMetrics(sh.data);
  if (await saveState(cl)) showToast("Activity updated and synced!", true);
}

async function deleteActivity(idx) {
  if (!state.isAdmin) return showToast("Deleting entries requires admin sign-in.");
  const cl = structuredClone(state.sheetData);
  cl[0].data = recalculateMetrics(cl[0].data.filter((d) => d.index_ !== idx));
  if (await saveState(cl)) showToast("Activity entry deleted.", true);
}

function exportBackupJson() {
  if (!state.isAdmin) { showToast("Admin sign-in required."); state.modal = { type: "admin" }; return renderModal(); }
  try {
    const url = URL.createObjectURL(new Blob([JSON.stringify(state.sheetData, null, 2)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `cinemark_2026_backup_${new Date().toISOString().slice(0, 10)}.json` });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("JSON backup downloaded.", true);
  } catch (_) { showToast("Could not export backup."); }
}

// Stale-Tab Auto-Reload Watcher (60s anti-loop localStorage guard + hidden-tab reload)
async function checkForAppUpdate() {
  try {
    const r = await fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" });
    if (!r.ok) return;
    const rem = await r.json();
    if (!rem || !rem.version || rem.version === APP_VERSION) return;
    if ((rem.forceReload === true || document.visibilityState === "hidden") && Date.now() - Number(localStorage.getItem(RELOAD_GUARD_KEY) || "0") > 60000) {
      try { localStorage.setItem(RELOAD_GUARD_KEY, String(Date.now())); } catch (_) {}
      return window.location.reload();
    }
    state.updateAvailable = rem.version; render();
  } catch (_) {}
}

function handleAction(el, ev) {
  const a = el.dataset.action, top = () => window.scrollTo({ top: 0, behavior: "smooth" });
  if (a === "backdrop-close") { if (ev.target === el) closeModal(); return; }
  if (a === "close-modal") return closeModal();
  if (a === "go-tab") { state.activeTab = el.dataset.tab || "overview"; render(); return top(); }
  if (a === "filter-month") { state.monthFilter = el.dataset.month || "ALL"; state.activeTab = "log"; render(); return top(); }
  if (a === "filter-genre") { state.genreFilter = el.dataset.genre || "ALL"; state.categoryFilter = "ALL"; state.activeTab = "log"; render(); return top(); }
  if (a === "filter-food") { state.categoryFilter = "Food"; state.genreFilter = "ALL"; state.activeTab = "log"; render(); return top(); }
  if (a === "quest-drill") {
    if (el.dataset.genre) { state.genreFilter = el.dataset.genre; state.categoryFilter = "ALL"; }
    else if (el.dataset.cat === "membership" && (el.dataset.title || "").toLowerCase().includes("snacker")) { state.categoryFilter = "Food"; state.genreFilter = "ALL"; }
    state.activeTab = "log"; render(); return top();
  }
  if (a === "quest-filter") { state.questFilter = el.dataset.filter || "all"; return render(); }
  if (a === "unlocked-filter") { state.unlockedFilter = el.dataset.filter || "ALL"; return render(); }
  if (a === "clear-search") { state.searchQuery = ""; return render(); }
  if (a === "reset-filters") { state.searchQuery = ""; state.categoryFilter = state.genreFilter = state.monthFilter = "ALL"; return render(); }
  if (a === "open-admin") {
    state.modal = { type: "admin" }; renderModal();
    if ((!window.firebase || !window.firebase.apps || !window.firebase.apps.length) && localStorage.getItem(ADMIN_HINT_KEY) === "1") ensureFirebaseAuth().catch(() => {});
    return;
  }
  if (a === "google-signin") return handleGoogleSignIn();
  if (a === "sign-out") return handleSignOut();
  if (a === "refresh-cloud") {
    if (!state.isAdmin) { showToast("Admin sign-in required."); state.modal = { type: "admin" }; return renderModal(); }
    return fetchLiveCloudData(false);
  }
  if (a === "export-json") {
    if (!state.isAdmin) { showToast("Admin sign-in required."); state.modal = { type: "admin" }; return renderModal(); }
    return exportBackupJson();
  }
  if (a === "open-add") {
    if (!state.isAdmin) { state.modal = { type: "admin" }; return renderModal(); }
    state.addFormGotSnacks = false; state.modal = { type: "add", payload: { category: "Movie" } }; return renderModal();
  }
  if (a === "toggle-add-snacks") {
    const f = document.getElementById("addEntryForm"), snap = f ? Object.fromEntries(new FormData(f).entries()) : {};
    state.addFormGotSnacks = el.dataset.val === "1"; if (!state.addFormGotSnacks) snap.snacks = "";
    state.modal = { type: "add", payload: snap }; return renderModal();
  }
  if (a === "open-edit" || a === "open-delete") {
    const e = computeMetrics().log.find((x) => x.index_ === Number(el.dataset.index));
    if (!e) return;
    state.modal = a === "open-edit" ? { type: "edit", payload: { ...e, snacks: getSnacks(e).join(", ") } } : { type: "delete", payload: { index_: e.index_, activity: e.activity } };
    return renderModal();
  }
  if (a === "confirm-delete") { const p = state.modal && state.modal.payload; closeModal(); if (p) deleteActivity(p.index_); return; }
  if (a === "reload-now") { try { localStorage.setItem(RELOAD_GUARD_KEY, String(Date.now())); } catch (_) {} window.location.reload(); }
}

function boot() {
  document.addEventListener("click", (e) => { const el = e.target.closest("[data-action]"); if (el) handleAction(el, e); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.modal) return closeModal();
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-action][role='button']")) { e.preventDefault(); handleAction(e.target, e); }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "logSearchInput") {
      state.searchQuery = e.target.value;
      const mnt = document.getElementById("logResultsMount");
      if (mnt) { const m = computeMetrics(); mnt.innerHTML = renderLogResults(filterLog(m.log), m.log.length); }
    }
  });
  document.addEventListener("change", (e) => {
    const id = e.target.id;
    if (id === "logCategoryFilter") { state.categoryFilter = e.target.value; render(); }
    else if (id === "logGenreFilter") { state.genreFilter = e.target.value; render(); }
    else if (id === "logMonthFilter") { state.monthFilter = e.target.value; render(); }
    else if (id === "addCategory" || id === "editCategory") {
      const snap = e.target.form ? Object.fromEntries(new FormData(e.target.form).entries()) : {};
      state.modal = { type: id === "addCategory" ? "add" : "edit", payload: { ...(state.modal && state.modal.payload), ...snap } };
      renderModal();
    }
  });
  document.addEventListener("submit", (e) => {
    if (e.target.id !== "addEntryForm" && e.target.id !== "editEntryForm") return;
    e.preventDefault();
    const fd = new FormData(e.target), activity = String(fd.get("activity") || "").trim();
    if (!activity) return;
    const base = { category: String(fd.get("category") || "Movie"), date: String(fd.get("date") || ""), activity, genre: String(fd.get("genre") || "") };
    if (e.target.id === "addEntryForm") { closeModal(); insertActivity({ ...base, snacks: state.addFormGotSnacks ? String(fd.get("snacks") || "") : "" }); }
    else if (state.modal && state.modal.payload) { const item = state.modal.payload; closeModal(); updateActivity(item, { ...base, snacks: String(fd.get("snacks") || "") }); }
  });

  render();
  fetchLiveCloudData(true);
  checkForAppUpdate();
  document.addEventListener("visibilitychange", () => checkForAppUpdate());
  setInterval(() => { if (document.visibilityState === "visible") checkForAppUpdate(); }, 300000);
  try { if (localStorage.getItem(ADMIN_HINT_KEY) === "1") setTimeout(() => ensureFirebaseAuth().catch(() => {}), 600); } catch (_) {}
}

boot();
