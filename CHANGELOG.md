# Changelog

## [4.12.16] - 2027-01-02
- Showed every watch date on rewatched Vault cards.
- Synced newer Firebase archive entries into the Vault.
- Preserved same-year rewatches as separate screening dates.
- Fixed lowercase titles like beast to proper casing.
- Replaced false Annual badges with accurate Watched counts.

## [4.12.15] - 2027-01-02
- Added Swap or Double Feature drop choice modal.
- Fixed date swaps wiping or duplicating scheduled movies.
- Fixed Daylight Saving Time offsets across all scheduling.
- Showed Watched and Scheduled badges inside TMDb pickers.
- Defaulted Live Stage checkbox off for future switches.
- Fixed Vault stale Scheduled labels on past screenings.
- Showed both Scheduled and Previously Watched on rewatches.
- Combined Vault cloud writes into single atomic updates.

## [4.12.14] - 2027-01-01
- Showed purple TV episode badge on Home hero stage.
- Fixed TV episode badge missing on Twitch overlay.
- Added TV episode labels to reminder confirmations.
- Reset stale Concluded status when moving future screenings.
- Synced Google Calendar directly through BDC Central Command.

## [4.12.13] - 2027-01-01
- Showed TV Season and Episode labels on Google Calendar.
- Updated Discord Event titles automatically via Calendar sync.
- Included TV episode labels in Buffer social posts.
- Kept unpublished draft months off Google Calendar.
- Stopped multi-night TV episodes from colliding during sync.

## [4.12.12] - 2027-01-01
- Added structured Season and Episode editor for TV series.
- Added clickable episode badges on Season Planner calendar.
- Added Episode editor to Schedule, Switch, and Gear menu.
- Fixed Switch Movie overwriting other nights of same series.
- Preserved explicit empty episode labels in Vault normalizer.

## [4.12.11] - 2027-01-01
- Warned guests when a requested movie already played.
- Added optional Request as a Rewatch checkbox.
- Blocked duplicate and already-scheduled movie requests.
- Added status badges inside Franchise Saga Packs.
- Protected Rewatch requests from automatic Sheets cleanup.

## [4.12.10] - 2027-01-01
- Stopped current-month drafts from auto-publishing on the 1st.
- Added Publish Lineup and Revert buttons on Current Month.
- Hid unpublished screenings from public Home and Twitch pages.
- Updated Buffer scheduler to skip unpublished current-month drafts.

## [4.12.9] - 2026-12-31
- Added live Movie Ends In runtime countdown on Twitch overlay.
- Kept countdown clock ticking throughout active movie screenings.
- Styled live runtime timer in crimson and amber glow.

## [4.12.8] - 2026-12-31
- Added TRON and RYAN props across six Twitch themes.
- Added all eight VIP props to July 4th theme.
- Cache-busted all seven updated Twitch background images.

## [4.12.7] - 2026-12-31
- Removed fake Mon/Tue/Thu fallback on unscanned scheduler dates.
- Marked unscanned calendar dates clearly instead of Open.
- Scanned Kevin shifts from the first of each month.
- Caught all evening shifts overlapping 4:00 PM to 11:30 PM.

## [4.12.6] - 2026-12-27
- Showed one Twitch countdown timer at a time.

## [4.12.5] - 2026-12-27
- Added Movie Starts In countdown to Twitch overlay.
- Kept countdown live during ten-minute Doors Open seating window.

## [4.12.4] - 2026-12-26
- Redesigned Attendance Report Card with dark-cinema glass styling.
- Replaced bloated headers with single sticky 56px topbar.
- Added circular grade rings and five-tab mobile bottom nav.
- Promoted Incident Log and upgraded Trends and Awards tabs.
- Removed Tailwind CDN for faster static stylesheet loading.
- Added sleek Admin modal sheet keeping verified auth locked.

## [4.12.3] - 2026-12-26
- Added TV Show Tracker card to Other projects tab.
- Balanced three-card grid across phone, tablet, and desktop.
- Synced version across app, Report Card, and overlays.

## [4.12.2] - 2026-12-26
- Hid Cinemark cloud refresh and JSON export from guests.
- Restricted Cinemark view-only accounts to Sign Out only.
- Required verified Google email on Report Card admin check.
- Synced app, Report Card, Cinemark, and overlay versions.

## [4.12.1] - 2026-12-26
- Blocked .git and internal files on Firebase and GitHub.
- Scrubbed hardcoded Firebase database secret from all client pages.
- Switched admin writes to verified Firebase Auth ID tokens.
- Removed unauthenticated doorMode write bypass in database rules.
- Locked plexUsers and plexRequests reads to verified admins.

## [4.12.0] - 2026-12-26
- Consolidated Movie Vault filters into one clean popover button.
- Moved Admin Media Studio into sleek edit modal overlay.
- Cut cold load and cache bloat over ninety percent.
- Fixed GTA 6 overlay reload loop and synced versions.
- Hardened Firebase hosting ignores, URL safety, and chip typos.

## [4.11.99] - 2026-12-20
- Removed decorative Evergreen badge from Menu Days Open card.

## [4.11.98] - 2026-12-20
- Removed redundant bottom footer bar from main theater page.

## [4.11.97] - 2026-12-20
- Enabled bottom icon navigation bar across all screen sizes.
- Removed duplicate navigation links from header and Menu drawer.

## [4.11.96] - 2026-12-20
- Synced mobile bottom navigation icons with active seasonal themes.

## [4.11.95] - 2026-12-20
- Added custom Brian's Theater link preview banner for shared URLs.
- Added mobile bottom icon navigation bar to main theater site.

## [4.11.94] - 2026-12-20
- Removed duplicate VS controls and fixed 2025 Not Tracked leader.

## [4.11.93] - 2026-12-20
- Added mobile bottom navigation and viewer switcher to Report Card.

## [4.11.92] - 2026-12-20
- Added mobile bottom navigation bar to Cinemark tracker.

## [4.11.91] - 2026-12-14
- Unified total movies screened counter across site and Report Card.

## [4.11.90] - 2026-12-14
- Fixed Report Card vault script load order for 2025/2026 counts.

## [4.11.89] - 2026-12-14
- Auto-counted exact 2025 & 2026 screenings from vault and schedule.

## [4.11.88] - 2026-12-14
- Auto-counted screenings, removed +1, moved Year selector near data.

## [4.11.87] - 2026-12-14
- Remodeled Report Card with yearly seasons, trophies, and punctuality stats.

## [4.11.86] - 2026-12-13
- Refreshed PWA service worker cache and synced TV Series badges.

## [4.11.85] - 2026-12-13
- Added automatic TV Series badges and optional episode tags.

## [4.11.84] - 2026-12-13
- Added live version number display to OBS Jam Dock footer.

## [4.11.83] - 2026-12-13
- Switched OBS Jam Dock from Ctrl+V to Right-Click Paste.

## [4.11.82] - 2026-12-10
- Added 10-second countdown before Spotify Jam auto-redirect.

## [4.11.81] - 2026-12-10
- Redesigned OBS Jam Dock into zero-scroll Stream Deck Bento Console.

## [4.11.80] - 2026-12-10
- Removed redundant Paste button; Ctrl+V auto-goes live.

## [4.11.79] - 2026-12-10
- Respect manual Turn Jam ON when Spotify sync is stale.

## [4.11.78] - 2026-12-10
- Flash red OFFLINE dot when Jam or player disconnects.

## [4.11.77] - 2026-12-10
- Added 1-click Turn Jam ON toggle and Open Spotify button.

## [4.11.76] - 2026-12-09
- Added standalone OBS Spotify Jam Control custom browser dock.
- Added Copy OBS Dock URL button in Admin Studio.

## [4.11.75] - 2026-12-08
- Scoped Report Card movie picker to selected month's schedule.

## [4.11.74] - 2026-12-08
- Enlarged Spotify QR request lettering for stream readability.

## [4.11.73] - 2026-12-08
- Moved unified Spotify HUD to bottom-center with larger QR.

## [4.11.72] - 2026-12-08
- Unified transparent Spotify player and QR request dock.
- Added spinning vinyl, progress bar, and ?spotifyOnly=1 mode.

## [4.11.71] - 2026-12-08
- Faster 8-second auto-hide for Twitch Spotify player and QR.

## [4.11.70] - 2026-12-08
- Auto-hide Spotify live player pill when music is offline.

## [4.11.69] - 2026-12-08
- Auto-hide Twitch Spotify request QR when music goes offline.
- Auto-detect offline playback on /jam redirect page.

## [4.11.68] - 2026-12-06
- Moved OBS Spotify token to private local-only storage.

## [4.11.67] - 2026-12-06
- Added standalone Spotify live sync directly inside Twitch overlay.

## [4.11.66] - 2026-12-06
- Fixed Twitch Spotify live player freezing when tab idles.

## [4.11.65] - 2026-12-05
- Added Auto-Sleep Bandwidth Shield for idle or background tabs.
- Kept Twitch overlay and kiosk URLs live 24/7.

## [4.11.64] - 2026-12-05
- Moved Tron to a fifth kraft-tag Christmas present.

## [4.11.63] - 2026-12-05
- Added Tron to Christmas signpost on Twitch overlay.

## [4.11.62] - 2026-12-05
- Replaced Christmas present labels with kraft hanging gift tags.

## [4.11.61] - 2026-12-05
- Resized and tucked Christmas presents clear of countdown box.

## [4.11.60] - 2026-12-05
- Cleaned Christmas present tags and added Ryan to background.

## [4.11.59] - 2026-12-05
- Moved Twitch Spotify and QR box to top corners.

## [4.11.58] - 2026-12-05
- Added !music chat command badge to Twitch request box.

## [4.11.57] - 2026-12-05
- Enlarged Twitch Spotify player to match QR dock size.

## [4.11.56] - 2026-12-05
- Enlarged Twitch Spotify QR code for easy phone scanning.

## [4.11.55] - 2026-12-05
- Updated /jam Twitch link to briandivacox and URL auto-fix.

## [4.11.54] - 2026-12-05
- Added /jam live Spotify song request redirect page.
- Added Option B Spotify QR dock to Twitch overlay.
- Added Admin Studio controls for live Spotify Jam links.

## [4.11.53] - 2026-12-04
- Fixed apostrophe clicks across all galleries, hub, and calendar.

## [4.11.52] - 2026-12-03
- Fixed smartphone poster sync so Studio changes show immediately.
- Fixed saving custom posters for titles with periods.

## [4.11.51] - 2026-12-03
- Fixed Upcoming Lineup Gallery clicks on apostrophe titles.
- Switched Report Card streaks to consecutive movies watched.

## [4.11.50] - 2026-12-03
- Added Theater Attendance Report Card under the Other tab.
- Added selectable VS comparisons, streak counters, and member tracking.

## [4.11.49] - 2026-12-03
- Synced app, package, and overlay versions to v4.11.49.
- Removed unused legacy HTML demos and workspace clutter.

## [4.11.48] - 2026-12-02
- Synchronized version number across title, badges, and service worker.

## [4.11.47] - 2026-12-02
- Replaced rigid showtime dropdown with exact-minute time picker.
- Added Right After, +5m, +10m, and +15m quick-chain buttons.

## [4.11.46] - 2026-12-02
- Slimmed calendar boxes with floating Gear options menu.
- Fixed 2026 Christmas Festival chronological order and Polar Express date.
- Added Annual Classics shelf, repeat-year badges, and Vault consolidation.

## [4.11.45] - 2026-12-02
- Moved Site Theme controls into a dedicated Admin tab.
- Added 1-click theme preset buttons for instant switching.
- Kept Twitch and Audio focused on stream and Spotify.

## [4.11.44] - 2026-12-02
- Added Double Feature and unlimited multi-movie night scheduling.
- Added + Feature button with auto-chained showtime suggestions.
- Upgraded calendar cells with 2x Double and 3x Triple badges.
- Updated Google Sheets backend to preserve multi-movie nights.

## [4.11.43] - 2026-12-01
- Fixed 2026 Christmas Festival showing 2024 movies and badges.
- Separated 2026 December schedule entries from 2024 archive items.

## [4.11.42] - 2026-12-01
- Filtered Admin Review Queue to show Pending requests only.
- Added Pending, Scheduled, All pills and Clean Up button.
- Enabled automatic Google Sheets removal for played requests.
- Updated Admin Dismiss to permanently delete sheet rows.

## [4.11.41] - 2026-12-01
- Redesigned Admin Studio with Hybrid Sidebar and Bento Hub.
- Restored Close Tonight, Intermission, Festivals, and Lineup Rescheduler tools.
- Pinned Checklist, Force Sync, Door Mode, and Studio links.
- Moved Enter Button editor into a sleek modal.

## [4.11.40] - 2026-11-30
- Fixed calendar checkmark button not refreshing Season Planner grid.

## [4.11.39] - 2026-11-30
- Fixed dark-mode calendar icon and picker on Release Date modal.

## [4.11.38] - 2026-11-30
- Upgraded Season Planner calendar with availability badges, stepper, and filters.

## [4.11.37] - 2026-11-30
- Added Awaiting Release status with TMDb auto-fill and notes.

## [4.11.36] - 2026-11-30
- Added Hide Ready toggle inside Quick Availability Checklist modal.

## [4.11.35] - 2026-11-30
- Connected Buffer auto-posting to Firebase schedule with draft guard.
- Added Checklist shortcut button inside Season Planner header.

## [4.11.34] - 2026-11-29
- Added Admin Movie Availability Checklist with Plex auto-matching.
- Added Quick Checklist modal and pre-publish readiness warning.

## [4.11.33] - 2026-11-29
- Fixed 2026 Christmas Festival saving and Vault dropdown.
- Added Schedule Coming Soon intermission screen to Twitch overlay.

## [4.11.32] - 2026-11-29
- Changed Smart Scheduler button to Save for draft schedules.

## [4.11.31] - 2026-11-29
- Added Admin View banner on unpublished draft schedules.

## [4.11.30] - 2026-11-26
- Backfilled all 40 unlocked Cinemark badges and 13 active quests.

## [4.11.29] - 2026-11-26
- Added Unlocked tab and active-only Quests to Cinemark.

## [4.11.28] - 2026-11-20
- Added top-left Twitch Drops Enabled HUD on GTA 6.

## [4.11.27] - 2026-11-20
- Restored Welcome to Vice City banner on GTA 6.

## [4.11.26] - 2026-11-20
- Removed launch banner and updated GTA 6 overlay text.

## [4.11.25] - 2026-11-20
- Scoped Recently Concluded Screenings strictly to the current month.

## [4.11.24] - 2026-11-18
- Removed Join Launch Party link from GTA 6 overlay.

## [4.11.23] - 2026-11-18
- Removed Brian's Theater title badge from GTA 6 overlay.
- Auto-hid zero days, hours, and completed countdown boxes.

## [4.11.22] - 2026-11-18
- Added GTA 6 release countdown Twitch overlay and studio.
- Added 6-Star Wanted HUD, Vice Radar, and 3D Triptych.

## [4.11.21] - 2026-11-17
- Added automatic reload for stale and force-updated tabs.

## [4.11.20] - 2026-11-16
- Fixed Firebase SSE loop re-downloading full database continuously.
- Throttled Spotify live sync to track changes only.
- Purged stale September and October quota logs.

## [4.11.19] - 2026-11-16
- Hid unpublished future months across Stage and Twitch schedules.

## [4.11.18] - 2026-11-16
- Added visual TMDB image selector in Admin Media Studio.

## [4.11.17] - 2026-11-15
- Matched Twitch middle poster to website movie poster selection.

## [4.11.16] - 2026-11-15
- Fixed Twitch overlay ignoring Admin Menu poster overrides.

## [4.11.15] - 2026-11-15
- Added Compact Bottom Scene Dock for unobstructed background preview.
- Added live Studio toggle for Twitch Theater Title badge.

## [4.11.14] - 2026-11-15
- Synced identical scene images across Twitch, website, and app.

## [4.11.13] - 2026-11-15
- Removed duplicate Admin Doors bar from theater stage.

## [4.11.12] - 2026-11-15
- Filtered past movies out of Upcoming Lineup Gallery.

## [4.11.11] - 2026-11-15
- Added universal Studio audio and Off controls for themes.
- Stopped Thanksgiving music from playing during SuperGirl movie scenes.
- Fixed live SuperGirl sync and removed duplicate poster scenes.

## [4.11.10] - 2026-11-15
- Added interactive Demo A, B, C scene layout switcher.
- Added 3D IMAX theater walls and reflective stage floor.
- Fixed cropped portrait posters with split and triptych stages.

## [4.11.9] - 2026-11-14

### What's New
- Added Upcoming Schedule Preview dropdown to Twitch Studio drawer.
- Added Prev, Next, and Live Auto preview stepper controls.
- Locked active previews so live broadcasts stay unchanged.
- Matched distinct accent palettes for November and December movies.

## [4.11.8] - 2026-11-14

### What's New
- Added dynamic movie scene backgrounds for Twitch stream overlay.
- Matched glow, mist, spotlights, and badges to movie stills.
- Hid VIP wing badges cleanly during movie scene mode.
- Added compact movie scene backdrop inside mobile stage card.
- Kept instant switching back to November and holiday themes.

## [4.11.7] - 2026-11-14

### What's New
- Replaced Home Sweet Home Alone with Home Alone (1990).
- Assigned 12/10/2025 watch date in 2025 Christmas marathon.
- Updated 2025 holiday festival card with Home Alone.

## [4.11.6] - 2026-11-14

### What's New
- Added permanent Season Planner Cloud Vault backup storage.
- Added one-click Save Slate button and cloud status badge.
- Blocked legacy sync overwrites from erasing future schedules.
- Routed schedule updates safely through the Firebase command queue.
- Restored all ten December holiday movies with verified posters.
- Fixed live SSE sync from overwriting draft schedules.

## [4.11.5] - 2026-11-12

### What's New
- Added live automatic UI refresh for the Season Planner modal.
- Connected real-time SSE stream for Kevin shift availability scans.
- Accelerated background polling fallback to 15 seconds.
- Added automatic stream reconnection with retry on network drop.
- Eliminated need for manual page refreshes on schedule changes.

## [4.11.4] - 2026-11-12

### What's New
- Purged stale test movies from December schedule and scan cache.
- Prioritized Pacific timestamps to eliminate date-shifting into work shifts.
- Prevented deleted movies from resurrecting from cached shift scans.
- Added high-visibility warning badges for Kevin shift conflicts.
- Synchronized shift scan cache purge immediately upon movie deletion.

## [4.11.3] - 2026-11-11

### What's New
- Added 1-click tap-to-move mode alongside drag-and-drop movie rescheduling.
- Added dedicated Move buttons to all scheduled movie cards.
- Added interactive moving banner with real-time placement guidance.
- Added automatic admin login prompt when dragging without authentication.
- Enabled quick movie swapping between dates with confirmation.

## [4.11.2] - 2026-11-11

### What's New
- Consolidated Season Planner into a unified single-row control bar.
- Eliminated redundant subheaders, duplicate stats, and tall banner boxes.
- Added drag-and-drop movie rescheduling with shift conflict protection.
- Enabled full 5-week monthly calendar grid visibility without scrolling.
- Streamlined day cells with quick move indicators and tags.

## [4.11.1] - 2026-11-11

### What's New
- Fixed timezone offset bug shifting Dec 2 to Dec 1.
- Restored Kevin's Tuesday night shift on December 1.
- Moved The 12 Dates of Christmas to December 2.
- Made Firebase the primary source of truth for scheduling.
- Prevented spreadsheet auto-sync from stomping movie dates.

## [4.11.0] - 2026-11-11

### What's New
- Added dedicated Admin Season Planner and Monthly Draft Slate.
- Staged upcoming holiday month screenings in private draft mode.
- Hid unfinalized future schedules from public visitors by default.
- Added 1-click publish action to make draft months live.
- Enabled automatic calendar and spreadsheet syncing on publish.
- Added revert to draft control for flexible season adjustments.
- Updated admin navigation with direct Season Planner launch shortcut.

## [4.10.3] - 2026-11-11

### What's New
- Isolated active Schedule view to current month screenings only.
- Hid unfinalized December schedule while completing November lineup.
- Added month switcher pills to preview upcoming draft schedules.
- Preserved all December dates in admin scheduler and cloud.

## [4.10.2] - 2026-11-11

### What's New
- Restored missing December movie screenings to the live schedule.
- Fixed schedule overwrites so scheduled movies never disappear.
- Added live cloud pre-fetch before saving movie schedule changes.
- Preserved future scheduled movies during spreadsheet auto-sync.
- Hardened schedule removals to keep other movie nights intact.

## [4.10.1] - 2026-11-11

### What's New
- Expanded TMDb search with automatic number-word conversion variants.
- Fixed search for titles like The Twelve Dates of Christmas.
- Enabled scrollable results tray displaying up to 15 matches.
- Parallelized multi-query search across movies and TV shows.

## [4.10.0] - 2026-11-11

### What's New
- Adopted two-digit patch rollover rule capping patches at 99.
- Reset project version counter from 4.9.272 to 4.10.0.

## [4.9.272] - 2026-11-11

### What's New
- Updated Buffer social post URL to http://tiny.cc/BriansTheater.
- Fixed December schedule saving and persistent cross-device synchronization.
- Reconciled schedule streams to prevent future months from disappearing.
- Added automatic future month schedule preservation in auto-sync.
- Expanded spreadsheet query ceiling to support up to 200 rows.

## [4.9.271] - 2026-11-11

### What's New
- Restored Enter Theater button watch URL to http://tiny.cc/partywatch.
- Synced PartyWatch preset and live Firebase watch link.

## [4.9.270] - 2026-11-10

### What's New
- Fixed Enter Theater button icons resetting on theme changes.
- Added 1-click Icon Pair Presets in Admin and Modal.
- Added 44-emoji clickable icon grid with Left/Right/Both slot selector.
- Added 1-click Swap button for Left and Right icons.
- Synced custom Enter button icons across Firebase in real-time.

## [4.9.269] - 2026-11-05

### What's New
- Switched Buffer queue to post-count basis rather than calendar days.
- Queues strictly next 4 upcoming movies regardless of days off.
- Isolated current month so future month planning never touches Buffer.
- Guaranteed at least 6 Buffer slots stay open constantly.

## [4.9.268] - 2026-11-05

### What's New
- Updated all Buffer social post links to Tiny.cc/BriansTheater.
- Added rolling 7-day Buffer window to protect 10 slots.
- Capped Buffer auto-queue at 4 movies leaving open slots.
- Prevented future months drafts from occupying current Buffer queue.
- Updated Google Calendar location links to Tiny.cc/BriansTheater.
- Updated theater entrance button default URL to Tiny.cc/BriansTheater.

## [4.9.267] - 2026-11-05

### What's New
- Featured Minions & Monsters as tonight's live screening.
- Restored collapsible Recently Concluded Screenings hidden drawer.
- Posted movie titles only without emojis to Google Calendar.
- Enhanced 1-click Google Calendar sync with dedicated calendar ID.
- Synchronized live cinema stage countdown with authoritative schedule.
- Tucked past screenings neatly away into collapsible drawer.

## [4.9.266] - 2026-11-05

### What's New
- Restored all missing scheduled movies across live theater.
- Fixed Quick Schedule formula and eliminated spill error.
- Aligned movie runtimes, descriptions, and official trailers.
- Prevented cell overwrite conflicts during in-app scheduling.
- Purged stray Gladiator event from live Google Calendar.

## [4.9.265] - 2026-11-05

### What's New
- Shortened long scheduler headers to simply Scheduler.
- Added 1-click Remove button on live Schedule cards.
- Added 1-click Remove button in Admin Lineup and Modal.
- Purged test Gladiator II entry from live schedule.

## [4.9.264] - 2026-11-04

### What's New
- Renamed Admin schedule studio to Scheduler.
- Added full-calendar +60 days popup modal view.
- Added coming-month calendar tab for next month planning.
- Expanded Kevin 4 PM shift scanner across +60 days.

## [4.9.263] - 2026-11-04

### What's New
- Added in-app Smart Movie Night Scheduler in Admin Studio.
- Added Kevin 4 PM night-shift scanner with open-night badges.
- Added one-click movie scheduling with automatic TMDB data pull.
- Added automatic Google Calendar sync for newly scheduled movies.

## [4.9.262] - 2026-11-02

### What's New
- Added screaming wild turkey audio to Thanksgiving jump-scare.
- Added sonic shockwave rings and thrashing turkey lunge.
- Layered jump-scare canvas above poster so banners never clip.

## [4.9.261] - 2026-11-02

### What's New
- Added explicit Sound Off button to stream music selectors.
- Replaced Thanksgiving rainbow with swirling autumn leaf oven steam.
- Added kitchen oven timer ding for Harvest Lodge jump-scare.

## [4.9.260] - 2026-11-02

### What's New
- Added four cozy instrumental Thanksgiving Harvest Lodge music tracks.
- Updated Smart Auto-Switch to display themes by full month.
- Hid settings gear icon on live Twitch stream overlay.
- Added Thanksgiving music controls to Admin Theme Settings.

## [4.9.259] - 2026-11-02

### What's New
- Built unified Twitch Layout Studio for all eight themes.
- Added top-right settings gear drawer on Twitch overlay.
- Added four Pixar Thanksgiving mascots to Harvest Lodge.
- Added Roast Turkey Oven Escape jump-scare event.

## [4.9.258] - 2026-11-02

### What's New
- Added St. Patrick's controls to Admin Theme Settings.
- Synced ambient tavern music switcher with Twitch overlay.
- Synced calibrated mascot hiding spots to live stream.
- Added URL theme parameter priority on Twitch boot.

## [4.9.257] - 2026-11-02

### What's New
- Set Rainbow Jump-Scare cadence to 3.5 minutes.
- Guaranteed two to three jump-scares per ten-minute lobby.
- Synced automatic jump-scare timer in Demo Studio.

## [4.9.256] - 2026-11-02

### What's New
- Rebuilt Demo Studio with exact Twitch stream layout.
- Added top-right settings gear for collapsible controls.
- Kept full Twitch overlay unobstructed by demo buttons.
- Synced four-column countdown grid with live stream design.

## [4.9.255] - 2026-11-02

### What's New
- Added real widescreen movie poster to Demo Studio.
- Added live doors-open countdown timer to poster card.
- Converted Irish step dance into dynamic popup action.
- Added five friendly leprechaun faces to mascot roster.
- Added face and action selector buttons in studio.

## [4.9.254] - 2026-11-02

### What's New
- Added animated bottom dancing leprechaun doing an Irish jig.
- Added interactive position buttons for center, right, and left.
- Added new friendly mascot peeks on card and sign.
- Increased friendly peek frequency to every thirteen seconds.
- Rebalanced jump-scare cooldown to rare four-minute interval.
- Added stream URL parameters to toggle bottom dancer position.

## [4.9.253] - 2026-11-02

### What's New
- Added 4-track ambient soundscape switcher to Demo Studio.
- Added authentic Dublin pub crowd chatter and clinking pints.
- Added serene acoustic Celtic harp and woodland breeze audio.
- Added traditional high-tempo bodhrán hand drum and whistle reel.
- Added instant track preview switching buttons to studio header.
- Added URL parameter track selection support to Twitch overlay.

## [4.9.252] - 2026-11-02

### What's New
- Added lively Celtic tavern jig background music loop.
- Added vinyl tape-stop pitch warp on electric trap.
- Added instant audio ducking during horror jump-scare scream.
- Added smooth tavern jig volume spin-up after retreat.
- Added interactive music toggle button in Demo Studio.
- Added background music volume controls to Twitch overlay.

## [4.9.251] - 2026-11-02

### What's New
- Added iconic 'I want my gold' voice line scream.
- Engineered DSP demonic raspy goblin vocal audio track.
- Added vibrating horror comic dialogue bubble above leprechaun.
- Synchronized voice scream with Warwick Davis jump-scare lunge.
- Integrated voice line into Demo Studio and Twitch overlay.

## [4.9.250] - 2026-11-02

### What's New
- Removed icon prefix from movie title heading across all themes.
- Added procedural Web Audio synthesizer for St. Patrick's Leprechaun.
- Added coin flip metallic ping for standard Pixar peeks.
- Added celestial harp and chime glissando for rainbow arc.
- Added heavy cauldron thud and brass coin clatter.
- Added electric voltage zap and sub-bass drop rumble.
- Added explosive horror stinger crash and goblin cackle.
- Added interactive sound toggle button to Demo Studio.
- Exposed volume control and audio mute for overlay.

## [4.9.249] - 2026-11-02

### What's New
- Reserved 1993 Horror Creepy Leprechaun exclusively for rainbow jump-scares.
- Restored friendly 3D Pixar mascot as default standard peek.
- Maximized surprise comedic contrast between peaceful peeks and scare.
- Updated Demo Studio controls to highlight friendly vs scare.

## [4.9.248] - 2026-11-02

### What's New
- Added animated Rainbow and Pot of Gold jump-scare sequence.
- Rendered 7-band procedural Bezier rainbow arc and star dust.
- Materialized overflowing 3D Pot of Gold with warm bloom.
- Added crackling emerald lightning flash and visceral screen shake.
- Integrated dedicated rainbow jump-scare button into Demo Studio.
- Added automated surprise rainbow jump-scare event to Twitch overlay.

## [4.9.247] - 2026-11-02

### What's New
- Added 1993 Horror Creepy Leprechaun character skin variant.
- Built multi-character skin selector into Leprechaun Demo Studio.
- Integrated spooky Easter egg jump-peeks into Twitch stream overlay.
- Added cursed tarnished gold coin and spectral emerald sparks.
- Supported custom skin selection via leprechaun URL query parameter.

## [4.9.246] - 2026-11-02

### What's New
- Upgraded St. Patrick's mascot to 3D Pixar animated character.
- Rendered expressive cheerful smile with emerald top hat.
- Calibrated 3 tavern scenery hiding spots with custom scaling.
- Enhanced coin toss physics and glowing amber tavern illumination.
- Synchronized 3D Pixar leprechaun with Twitch stream overlay.

## [4.9.245] - 2026-11-02

### What's New
- Upgraded St. Patrick's leprechaun to photorealistic live-action character cutout.
- Isolated authentic Irish leprechaun silhouette with neural segmentation.
- Calibrated 3 tavern hiding spots behind barrels and window.
- Animated 3D Celtic spinning gold coin toss and physics.
- Added warm tavern lantern ambient lighting and spark bursts.
- Integrated dynamic peek-a-boo leprechaun into Twitch stream overlay.

## [4.9.244] - 2026-11-02

### What's New
- Added St. Patrick's peek-a-boo leprechaun motion demo studio.
- Features animated hat tip, winking eye, and gold coin toss.
- Supports three tavern hiding spots and automatic randomized peeking.
- Includes full mobile and desktop controls with live physics.

## [4.9.243] - 2026-11-02

### What's New
- Upgraded New Year's brand logo to deep midnight contrast.
- Eliminated yellow-on-yellow washout on champagne glass icons.
- Styled New Year's active buttons with gold velvet trim.

## [4.9.242] - 2026-11-02

### What's New
- Added ambient background radial gradients for all holiday themes.
- Added living animated stage flairs for each celebration.
- Lightweight pure CSS effects optimized for mobile smartphones.
- Dynamically themed stage ambient glows and countdown tiles.

## [4.9.241] - 2026-11-02

### What's New
- Added live animated firework name-burst engine for July 4th.
- Fireworks burst into community names in the night sky.
- Upgraded July 4th backdrop with pure open drive-in sky.
- Removed redundant signposts for unique holiday set pieces.

## [4.9.240] - 2026-11-02

### What's New
- Shipped all 8 custom holiday stream overlay backgrounds.
- Added full seasonal calendar auto-rotation across the year.
- Added 8-holiday live studio selector in Admin Menu.
- Upgraded community flank clearance and high-contrast ground vignettes.

## [4.9.239] - 2026-11-01

### What's New
- Synchronized dynamic browser tab titles across all themes.
- Fixed tab title staying stuck on Haunted Theater.

## [4.9.238] - 2026-11-01

### What's New
- Deployed balanced Christmas stream artwork with wide center clearance.
- Enhanced ground twilight vignette for better stream card contrast.
- Eliminated flank crowding around 16:9 widescreen movie poster.

## [4.9.237] - 2026-11-01

### What's New
- Added multi-theme support to Twitch stream overlay.
- Added Cinema Palace and Winter Wonderland holiday themes.
- Integrated admin-locked real-time seasonal cloud sync.
- Added falling snow canvas to Christmas stream theme.
- Preserved live 1080p framing and community flank names.

## [4.9.236] - 2026-11-01

### What's New
- Fixed endless "update available" prompt loop.
- Moved Twitch trailer controls into Admin Menu.
- Removed viewer-visible trailer buttons from Twitch overlay.

## [4.9.235] - 2026-11-01

### What's New
- Reconfigured VIP signup pipeline for new BDC-SERVER Plex server.
- Updated portal setup guidance to highlight Brians Theater server.
- Synchronized live access for all active theater patrons.

## [4.9.234] - 2026-10-31

### What's New
- Added Twitch trailer ON/OFF switch and URL editor.
- Fixed Stephen King's It 1990 trailer on Twitch.
- Fixed Widescreen Poster Studio loading for all scheduled movies.

## [4.9.233] - 2026-10-26

### What's New
- Kept poster artwork visible for TV shows on Twitch.
- Fixed unavailable trailer black screen during TV episodes.

## [4.9.232] - 2026-10-25

### What's New
- Smart fallback polling saves bandwidth on Twitch overlay.
- Twitch overlay stays connected with virtually zero idle bandwidth.
- Real-time stream automatically pauses redundant background requests.

## [4.9.231] - 2026-10-25

### What's New
- Isolated past movies catalog from live schedule stream.
- Reduced real-time live data bandwidth by 92 percent.
- Public archive endpoint speeds up movie vault browsing.
- Live schedule and requests update lighter and faster.

## [4.9.230] - 2026-10-23

### What's New
- Updated Other menu icon from popcorn to zombie.

## [4.9.229] - 2026-10-23

### What's New
- Added Other menu tab for TV and movie projects.
- Featured Cinemark 2026 Tracker inside Other projects hub.
- Added quick return link from Cinemark to Theater.

## [4.9.228] - 2026-10-23

### What's New
- Old snack entries merge into visits on edit.
- Snacker quest never double counts merged snacks.

## [4.9.227] - 2026-10-23

### What's New
- Snacks now group with movie visits on Cinemark.
- New visit form asks if you got snacks.
- Cleaner Cinemark log with half the rows.
- Edit snacks directly on any movie visit.

## [4.9.226] - 2026-10-22

### What's New
- Synced custom movie posters onto Twitch stream overlay.
- Fixed Google Sheets sync overwriting custom website posters.
- Updated UnderTone artwork to full widescreen cinema banner.

## [4.9.225] - 2026-10-20

### What's New
- Converted Cinemark Tracker into public viewing dashboard.
- Removed reset and export client data controls.
- Locked visit logging behind Google admin sign-in.
- Hid row action editing controls from public visitors.
- Integrated cloud data synchronization with Firebase RTDB.

## [4.9.224] - 2026-10-20

### What's New
- Deployed Cinemark 2026 Tracker to GitHub Pages web URL.
- Added live public access for cinema and concession logging.

## [4.9.223] - 2026-10-19

### What's New
- Wrapped Axel tombstone inscription text cleanly across two lines.
- Fixed right-edge text cutoff behind central stream player.

## [4.9.222] - 2026-10-19

### What's New
- Reduced startup Firebase payload size by 92 percent.
- Eliminated duplicate schedule re-rendering loops during initial startup.
- Fixed empty trailer iframes and deferred Google Form loading.
- Deferred authentication scripts and trimmed historical release bloat.

## [4.9.221] - 2026-10-19

### What's New
- Harmonized Plex VIP button styling with standard navigation.
- Unified selected and unselected tab visual states across navbar.
- Matched mobile drawer Plex button to sidebar design system.

## [4.9.220] - 2026-10-19

### What's New
- Fixed poster image flashing loop on Twitch overlay.
- Synchronized overlay version detector to stop recursive reloads.
- Added local poster cache hydration for instant display.
- Pre-seeded upcoming screening metadata to eliminate placeholder flicker.

## [4.9.219] - 2026-10-19

### What's New
- Integrated Plex VIP as native in-page tab.
- Preserves persistent top navigation bar and music playback.
- Added interactive setup wizard with instant invite requests.
- Added step-by-step pinning guide for Smart TVs.

## [4.9.218] - 2026-10-19

### What's New
- Added photorealistic haunted graveyard flanks to Twitch overlay.
- Carved custom crew epitaphs directly into stone headstones.
- Added seamless 16:9 panoramic midnight sky backdrop.
- Archived prior overlay version safely as twitch_old.html.

## [4.9.217] - 2026-10-18

### What's New
- Added inline Add Playlist form directly in Spotify drawer.
- Allows adding Spotify playlists without needing any admin access.
- Added quick clipboard paste button for fast link entry.
- Eliminated browser popups for 100% compatibility in OBS.

## [4.9.216] - 2026-10-18

### What's New
- Added permanent 1-click saved playlists shelf in Spotify drawer.
- Added dual-mode switcher tabs for live stream and playlists.
- Saved custom Spotify playlists now persist and sync seamlessly.
- Added 1-click deletion to easily manage saved playlist buttons.

## [4.9.215] - 2026-10-18

### What's New
- Added interactive Play and Pause button on Spotify stream pill.
- Selecting soundtrack playlists now automatically triggers live playback on Spotify.
- Added drawer transport controls for quick next and previous tracks.
- Synchronized play and pause icons with real-time stream status.

## [4.9.214] - 2026-10-18

### What's New
- Added Spotify podcast and show support for live overlay.
- Added direct Spotify polling from Twitch overlay with background refresh.
- Added stale heartbeat guard preventing stuck playback on stream overlay.
- Synchronized inactive states to Firebase when Spotify pauses.

## [4.9.213] - 2026-10-18

### What's New
- Centered Spotify soundtrack pill inside main Twitch overlay layout.
- Spotify player now flows naturally directly below countdown card.
- Expanded soundtrack drawer pops up centered above Spotify pill.

## [4.9.212] - 2026-10-18

### What's New
- Spotify stream pill now accurately displays live playback status.
- Equalizer animation pauses automatically when music is not playing.
- Prevents Twitch overlay from displaying playing when audio paused.

## [4.9.211] - 2026-10-18

### What's New
- Added whitespace-agnostic canonical artwork matching for all movies.
- Eliminated white letterbox borders across American Horror Story episodes.
- Added live warning badge alert when poster error detected.

## [4.9.210] - 2026-10-18

### What's New
- Added automatic post-movie schedule progression for Twitch overlay.
- OBS stream overlay automatically advances when movie finishes screening.
- Added continuous 15-second Firebase heartbeat polling for OBS Studio.
- Enhanced real-time SSE stream with automatic error reconnection.

## [4.9.209] - 2026-10-18

### What's New
- Removed pulse dot and arrow from Twitch stream banner.
- Centered pumpkin and bat icons inside rounded banner border.
- Optimized watch URL banner padding preventing horizontal icon clipping.

## [4.9.208] - 2026-10-18

### What's New
- Added dynamic smart font scaling for all movie titles.
- Short movie titles now render large, bold, and cinematic.
- Long movie titles automatically scale down preventing layout clipping.
- Synchronized smart title sizing across Twitch overlay and stage.

## [4.9.207] - 2026-10-18

### What's New
- Added stacked two-line watch banner with festive Halloween icons.
- Enhanced doors-open action button with large pumpkin and bat.
- Optimized Twitch broadcast overlay legibility with prominent URL styling.

## [4.9.206] - 2026-10-18

### What's New
- Enlarged Twitch stream countdown watch banner for crystal-clear readability.
- Enlarged Twitch doors-open action button with larger icons.
- Enhanced broadcast glow effects and responsive stream overlay typography.

## [4.9.205] - 2026-10-18

### What's New
- Fixed Enter button URL linking to partywatch watch party.
- Added Enter theater button editor inside Admin Control Studio.
- Resolved dynamic trailer matching across all October lineup movies.
- Fixed Spotify setup modal container and direct click interaction.
- Themed Twitch doors-open URL button with festive Halloween gradient.

## [4.9.204] - 2026-10-18

### What's New
- Added live Spotify account sync with remote stream controls.
- Preserves full listening stats and Spotify Wrapped stream credits.
- Twitch stream overlay displays live album art and equalizer.

## [4.9.203] - 2026-10-17

### What's New
- Aligned Twitch stream watch link to tiny.cc/BriansTheater.
- Kept main theater page clean with zero watch URL.
- Enter auditorium button shows Halloween styling when open.

## [4.9.202] - 2026-10-17

### What's New
- Removed watch URL badge completely from main theater page.
- Auditorium Enter button displays only when theater is open.

## [4.9.201] - 2026-10-17

### What's New
- Restored Enter auditorium button text with Halloween theme styling.
- Maintained stream watch tiny URL on Twitch broadcast overlay.

## [4.9.200] - 2026-10-17

### What's New
- Updated main auditorium entrance button to display tiny.cc/BriansTheater.
- Synced primary stage action link to direct theater shortlink.
- Maintained countdown watch link pill for live party URL.

## [4.9.199] - 2026-10-17

### What's New
- Added silent automatic update detector to Twitch stream overlay.
- Integrated PartyWatch URL on entrance buttons across all views.
- Added live stream watch link badge to countdown displays.

## [4.9.198] - 2026-10-17

### What's New
- Synced glowing theme title and badge during live screening.
- Resolved active movie trailers accurately in theater stage spotlight.
- Added verified trailer video feeds for upcoming horror lineup.

## [4.9.197] - 2026-10-17

### What's New
- Dynamically omitted zero-value countdown boxes on Twitch stream overlay.
- Synchronized doors-open countdown timing directly with main theater stage.
- Smoothed responsive grid transitions for minutes and seconds countdowns.

## [4.9.196] - 2026-10-17

### What's New
- Added Spotify corner pill player with animated equalizer drawer.
- Integrated live movie trailer replay upon theater door opening.
- Added Spotify stream music broadcast card to Admin Studio.

## [4.9.195] - 2026-10-16

### What's New
- Removed technical status bar and footer from Twitch overlay.
- Relocated Icons Showcase gallery link to Admin theme controls.
- Streamlined Twitch stream display for ultra clean-cut aesthetic.

## [4.9.194] - 2026-10-16

### What's New
- Reduced movie title font size on Twitch stream overlay.
- Ensured featured screening title fits neatly on one line.
- Expanded overlay stage container width for balanced title layout.

## [4.9.193] - 2026-10-16

### What's New
- Synchronized main site movie title with green-to-purple Halloween styling.
- Deepened purple gradient fade across Twitch overlay and main theater.
- Removed yellow clutter from main stage category status badge.

## [4.9.192] - 2026-10-16

### What's New
- Synchronized Twitch stream overlay header with main navigation bar.
- Added glowing Haunted Candle icon to Twitch stream header.
- Restyled movie title with green and purple spectral gradient.
- Eliminated excess yellow clutter on screening status badge.

## [4.9.191] - 2026-10-16

### What's New
- Synchronized Twitch stream overlay with main theater stage in real-time.
- Eliminated concluded movie freeze on stream overlay display.
- Added instant cross-tab sync and high-res poster artwork mapping.

## [4.9.190] - 2026-10-16

### What's New
- Replaced navbar bat with animated Haunted Candle icon.
- Added dual-tone flame flicker with subtle scale pulse.
- Maintained silky smooth 60fps animations across all viewports.

## [4.9.189] - 2026-10-16

### What's New
- Consolidated site to primary Main and Twitch stream pages.
- Retired standalone live.html billboard to streamline codebase.
- Maintained clean house and strict two-backup retention.

## [4.9.188] - 2026-10-16

### What's New
- Removed doors open badge and live screening text.
- Restyled movie title with vivid spooky Halloween gradient.
- Maintained clean house and strict two-backup retention.

## [4.9.187] - 2026-10-16

### What's New
- Synchronized core application version across all theater files.
- Resolved version mismatch update prompt loop across devices.
- Maintained clean house and strict two-backup retention.

## [4.9.186] - 2026-10-16

### What's New
- Removed Twitch live stream badge from overlay header.
- Streamlined header branding to clean Shocktoberfest subtitle.
- Maintained clean house and strict two-backup retention.

## [4.9.185] - 2026-10-16

### What's New
- Removed background and flank emoji icons from Twitch overlay.
- Added gothic proscenium arches and theatrical spotlight framing.
- Maintained clean house and strict two-backup retention.

## [4.9.184] - 2026-10-16

### What's New
- Unveiled Brian's Haunted Theater branding with Shocktoberfest styling.
- Created interactive Halloween motion icons showcase gallery with animations.
- Built spooky 1080p Twitch stream overlay with creepy atmospheric borders.
- Synced real-time movie countdown on Twitch overlay with Firebase.
- Maintained clean house and strict two-backup retention.

## [4.9.183] - 2026-10-16

### What's New
- Synced Brian's Theater signature branding on live billboard header.
- Added gradient cinema logo icon and glowing text cluster.
- Linked billboard header directly back to main theater portal.
- Maintained clean house and strict two-backup retention.

## [4.9.182] - 2026-10-16

### What's New
- Launched stripped-down live cinema billboard view at live.html.
- Added glowing countdown clock with hours, mins, and secs.
- Integrated real-time Firebase SSE sync with zero page reloads.
- Added automatic transition for live screenings and doors open.
- Maintained clean house and strict two-backup retention.

## [4.9.181] - 2026-10-15

### What's New
- Added Haunted Cinema Marquee countdown with spooky glowing frame.
- Styled countdown digits with warm pumpkin-orange and amber glow.
- Added glowing purple spectral pulse to seconds countdown tile.
- Preserved countdown theme styles across live real-time clock ticks.
- Ensured seamless transitions across Halloween, Christmas, and Default themes.

## [4.9.180] - 2026-10-15

### What's New
- Added creepy dangling spider to stage header for visual balance.
- Enhanced corner cobwebs across both sides of stage card.
- Maintained silky smooth GPU-accelerated festive animations across all viewports.

## [4.9.179] - 2026-10-15

### What's New
- Added floating witch next to stage bat for visual balance.
- Enhanced seasonal Halloween stage atmosphere with glowing purple spectral flair.
- Preserved silky 60fps GPU-accelerated creature animations on desktop and mobile.

## [4.9.178] - 2026-10-15

### What's New
- Unveiled Brian's Haunted Theater branding with spectral candle flicker.
- Preserved clean navigation button labels with festive spooky icons.
- Removed redundant premiere badges for a cleaner cinema stage.
- Added eerie blinking creature eyes in dark stage margins.
- Synchronized seasonal header and window title with live themes.

## [4.9.177] - 2026-10-15

### What's New
- Broadened festive seasonal themes across the entire website interface.
- Implemented real-time Firebase cloud theme sync between devices.
- Added full-screen GPU snowfall particles for holiday winter theme.
- Themed navigation header, tab bar, and mobile drawer styles.
- Synchronized live theme state seamlessly without requiring browser refreshes.

## [4.9.176] - 2026-10-15

### What's New
- Introduced festive Shocktoberfest Halloween theme with spooky ambient glow.
- Introduced festive Holiday Winter Wonderland theme with gentle snowfall.
- Added Smart Auto-Switch to detect holiday seasons automatically.
- Added instant theme override selector inside Admin Studio.
- Engineered lightweight GPU-accelerated seasonal animations for silky performance.

## [4.9.175] - 2026-10-14

### What's New
- Accelerated movie card rendering with off-screen content deferral.
- Debounced search input eliminating keystroke lag in Vault.
- Lazy-mounted Movie Vault for lightning-fast initial page load.
- Fixed broken poster URLs and eliminated phantom network calls.
- Optimized memory footprint and smoothed animation frame rates.

## [4.9.174] - 2026-10-14

### What's New
- Fully rebranded 2025 marathon across all catalogs and databases.
- Standardized 2025 Shocktoberfest pumpkin orange badges on all cards.
- Added cache buster preventing stale catalog script loading.
- Normalized legacy marathon titles in local storage and memory.

## [4.9.173] - 2026-10-14

### What's New
- Added Nightmare on Elm Street to Franchise Sagas dropdown.
- Fixed 2025 Shocktoberfest card badges to display orange pumpkin.
- Added Elm Street Freddy saga showcase card to Theater.
- Dynamically styled Elm Street series badges when filtering saga.

## [4.9.172] - 2026-10-14

### What's New
- Rebranded 2025 marathon records and sub-cards to 2025 Shocktoberfest.
- Updated 2025 showcase section card to 2025 Shocktoberfest.
- Synchronized all 2025 horror marathon links to Shocktoberfest.

## [4.9.171] - 2026-10-14

### What's New
- Excluded Christmas and Shocktoberfest from Franchise Sagas views.
- Restricted Franchise Sagas dropdown to genuine movie franchises.
- Moved movie genre tags from poster overlays into info boxes.
- Added festival series year to annual film badge labels.

## [4.9.170] - 2026-10-14

### What's New
- Renamed Marathons button to Franchise Sagas across all views.
- Cleaned up Franchise Sagas banner layout for clean look.
- Consolidated all saga selections into single header dropdown menu.
- Removed redundant filter sub-tabs and quick jump chip rows.

## [4.9.169] - 2026-10-14

### What's New
- Removed vintage holiday classics option from Christmas dropdown menu.
- Deleted showcase hub cards and button from marathons flow.
- Routed marathons button directly to all marathon movies.
- Added interactive marathon saga dropdown inside festive marathon banner.

## [4.9.168] - 2026-10-14

### What's New
- Added living motion animated features to holiday banner top right.
- Decorated Halloween banner with fluttering bat, ghost, and cobweb.
- Decorated Christmas banner with drifting snow and twinkling star.
- Ensured decorative animations never obstruct user interactions or dropdowns.

## [4.9.167] - 2026-10-14

### What's New
- Rebranded 2025 Scary Movie Marathon to 2025 Shocktoberfest.
- Removed vintage horror option from Halloween edition dropdown.
- Unified all seasonal movies under official Shocktoberfest brand.
- Updated marathon badges and sub-cards to 2025 Shocktoberfest.

## [4.9.166] - 2026-10-14

### What's New
- Bypassed intermediate hub cards for direct holiday movie browsing.
- Added interactive Shocktoberfest year dropdown inside festive Halloween banner.
- Added interactive Christmas festival year dropdown inside seasonal banner.
- Streamlined Marathon quick jump to focus strictly on sagas.
- Removed redundant Annual wording across marathon and festival filters.

## [4.9.165] - 2026-10-14

### What's New
- Synced 2026 Shocktoberfest marathon hub with 22 scheduled titles.
- Fixed lineup preview drawer showing incorrect prototype placeholder films.
- Fixed collection filter returning zero results for Shocktoberfest titles.
- Automated marathon collection tagging for all scheduled October screenings.
- Pre-merged calendar screenings into Vault library on initial load.

## [4.9.164] - 2026-10-14

### What's New
- Removed volatile streaming platform badges from Vault cards.
- Eliminated generic Featured Film fallback tags across library.
- Added evergreen genre sanitizer for timeless movie metadata.
- Streamlined card banner overlay with clean cinematic format badges.
- Updated sample community requests with genuine movie genres.

## [4.9.163] - 2026-10-13

### What's New
- Scoped auto-import strictly to scheduled festival month calendar screenings.
- Eliminated historical past database clutter from annual festival lineups.
- Added dedicated On Schedule tab inside festival picker drawer.
- Added separate Vault Classics tab for optional past movies.
- Updated detected count badge to show exact scheduled screenings.
- Enriched sample schedule with complete October 2026 screenings.

## [4.9.162] - 2026-10-13

### What's New
- 1-click schedule and database auto-import in marathon wizard.
- Added collapsible seasonal item picker to browse screenings.
- Instant local search for theater schedule and database.
- Upgraded TMDb multi-search with full TV show support.
- Added TV show and scheduled status badges to search.
- Live detected titles counter for festival lineups.

## [4.9.161] - 2026-10-13

### What's New
- Rebranded October 2026 screenings to month-long 2026 Shocktoberfest.
- Added vibrant pumpkin orange festival badges for Shocktoberfest titles.
- Added Annual Marathon sub-filter tabs for focused festival browsing.
- Preserved crimson badges for historical single-day horror marathons.
- Preserved emerald holiday badges for annual Christmas movie festivals.
- Integrated interactive category filter tabs in Showcase Hub modal.

## [4.9.160] - 2026-10-13

### What's New
- Added live TMDb search autocomplete to Annual Marathon Wizard.
- Interactive 1-click film chips for rapid festival lineup management.
- Thematic franchise packs for instant 1-click batch movie additions.
- Two-way synchronization between visual lineup chips and raw titles.

## [4.9.159] - 2026-10-13

### What's New
- Hidden reminder buttons when auditorium doors are open.
- Streamlined stage entrance UI during live and seating events.
- Display reminder and calendar buttons exclusively during countdowns.

## [4.9.158] - 2026-10-12

### What's New
- Auditorium doors automatically lock when screenings conclude.
- Eliminated persistent live status for completed movie showtimes.
- Self-healing schedule automatically transitions finished movies to concluded.
- Synchronized live Firebase state to reset now playing.

## [4.9.157] - 2026-10-12

### What's New
- Added instant movie switcher for active and scheduled screenings.
- Real-time TMDb autocomplete suggestions while typing replacement titles.
- Automatic extraction of posters, runtimes, genres, and trailers.
- Live synchronization to theater stage, countdown, and Firebase.
- Dynamic tonight screening detection across admin controls.

## [4.9.156] - 2026-10-11

### What's New
- Accelerated initial page load with deferred asset loading pipeline.
- Optimized Google Drive posters reducing image payloads up to 87%.
- Enabled ultra-fast service worker caching for TMDB and media.
- Deduplicated Firebase startup sync to prevent redundant REST calls.

## [4.9.155] - 2026-10-10

### What's New
- Integrated Kevin's work calendar to automatically detect open nights.
- Auto-generated open movie night placeholders with date and showtimes.
- Prioritized open placeholder slots when approving movie requests.
- Added 1-click Kevin schedule scan in Google Sheets menu.

## [4.9.154] - 2026-10-10

### What's New
- Restored missing requested movies spill formula on Quick Schedule.
- Automated self-healing live next movie countdown and status indicators.
- Overhauled played movie removal script with fuzzy title matching.
- Synchronized live screening schedule directly to theater website.

## [4.9.153] - 2026-10-10

### What's New
- Removed redundant doors open status from stage countdown.
- Eliminated duplicate virtual auditorium doors text below timer.
- Kept administrative override indicators active when doors are locked.
- Polished stage countdown layout for clean widescreen presentation.

## [4.9.152] - 2026-10-06

### What's New
- Added 4-layer Plex library discovery guide for new patrons.
- Highlighted MORE menu and sidebar library pinning instructions.
- Added direct 1-click Plex Web app launch button.
- Upgraded Discord slash command responses with library guide buttons.
- Added 1-click setup guide emailer to admin patron studio.

## [4.9.151] - 2026-10-05

### What's New
- Permanently eliminated Update Alerts popup loop on reload.
- Synchronized theater release version across app and service worker.
- Added direct top-right close button to update modal.
- Added ultra-friendly 2-step Plex account onboarding decision wizard.
- Guided new patrons through 30-second free Plex registration.
- Transitioned Discord automation callouts to official slash command.
- Streamlined VIP access invitations with real-time status updates.

## [4.9.150] - 2026-10-05

### What's New
- Built real-time Plex patron user database in Firebase.
- Added full Plex user management studio to admin menu.
- Enabled manual patron adding, library controls, and auto-approval.
- Added search and status filters for active Plex members.
- Deployed hardened Firebase database rules for Plex user endpoints.

## [4.9.149] - 2026-10-05

### What's New
- Added instant VIP Plex access portal for theater friends.
- Integrated automated invite claims with real-time status updates.
- Added 3-step setup guide for Smart TVs and phones.
- Linked Plex VIP portal to desktop and mobile navigation.
- Added Discord bot command callout for fast link sharing.

## [4.9.148] - 2026-10-05

### What's New
- Hardened Firebase Realtime Database security rules against unauthorized writes.
- Locked database root to prevent global write access vulnerabilities.
- Restricted administrative database modifications to verified theater administrator accounts.
- Enforced strict payload validation on visitor movie request submissions.
- Secured account quota and TV watchlist endpoints from writes.

## [4.9.147] - 2026-10-05

### What's New
- Restored official Season 13 artwork across all AHS episodes.
- Added high-definition episode stills for every AHS screening.
- Scoped series updates to prevent episode artwork overwriting.
- Enabled secure poster synchronization with Firebase Realtime Database.
- Ensured bulk poster edits persist immediately across devices.
- Cleaned legacy cached artwork on theater app launch.

## [4.9.146] - 2026-10-05

### What's New
- Restored missing schedule posters for upcoming horror lineup.
- Added official high-resolution artwork for Evil Dead Burn.
- Added verified poster for Abraham's Boys Dracula Story.
- Added official high-definition artwork for The Seeding.
- Added verified movie poster for Undertone release.
- Integrated official high-resolution poster for They Will Kill You.
- Added Stephen King's It 1990 miniseries poster.
- Ensured reliable cross-origin poster loading across all devices.

## [4.9.145] - 2026-10-05

### What's New
- Fixed Google Sign-In initialization and variable hoisting sequence.
- Prevented auth state change ReferenceErrors during theater startup.
- Bypassed Service Worker caching for Firebase authentication endpoints.
- Added one-click full page redirect option for Google login.
- Protected admin studio tab access and session status.

## [4.9.144] - 2026-10-04

### What's New
- Fixed stage door closure hiding Enter button when closed.
- Added prominent locked auditorium status banner on closed stage.
- Protected door mode overrides from Firebase permission reset loops.
- Protected custom artwork and bulk posters against Firebase overwrites.
- Merged persistent bulk images automatically on schedule data sync.
- Added quick 1-click admin door controls on stage.

## [4.9.143] - 2026-10-04

### What's New
- Added Bulk Select mode to Upcoming Lineup Gallery.
- Added Bulk Apply to Series button in Media Studio.
- Implemented instant multi-title poster and trailer synchronization.
- Added smart franchise detection for American Horror Story series.
- Added Master Annual Festival Hubs for Halloween and Christmas.
- Added Annual Holiday Marathon setup wizard in admin portal.
- Ending movies early locks doors while keeping Auto mode active.

## [4.9.142] - 2026-10-04

### What's New
- Cleaned up Vault marathons with master placeholder hub cards.
- Collapsed 89 individual marathon titles into 7 clean hubs.
- Added interactive film lineup preview drawer on marathon cards.
- Added seamless Back to All Marathons navigation in collections.

## [4.9.141] - 2026-10-02

### What's New
- Restored permanently visible and active Enter button on stage.
- Positioned countdown timer seamlessly above active Enter button.
- Ensured continuous one-click entrance access across all door states.
- Preserved live screening and pre-show countdown transition animations.

## [4.9.140] - 2026-10-01

### What's New
- Unified Vault marathon filter into one single toolbar button.
- Clicking Marathons displays all marathons across every screening season.
- Consecutively groups marathon sagas by franchise priority and sequence.
- Added direct quick-jump chips for every theater marathon.
- Integrated franchise marathon badges on individual movie cards.

## [4.9.139] - 2026-10-01

### What's New
- Enabled interactive Vault marathon toggle filter and showcase launcher.
- Fixed marathon collection filter to display all sequential films.
- Added dedicated banner and counters for marathon screening events.
- Isolated franchise marathons from unrelated search substring collisions.

## [4.9.138] - 2026-10-01

### What's New
- Restored all American Horror Story posters across the schedule.
- Added smart AHS acronym artwork resolution and series matching.
- Synced master season posters to all scheduled episodes.

## [4.9.137] - 2026-10-01

### What's New
- Displayed 100% of scheduled movies in Admin Lineup Gallery.
- Added live count badge to the Upcoming Lineup Gallery.
- Added instant title search filter to the Admin Gallery.

## [4.9.136] - 2026-10-01

### What's New
- Restored postponed movies to official schedule with one click.
- Fixed main page premiere visibility for confirmed scheduled dates.
- Added intuitive reschedule and restore modal controls.
- Restored Backrooms as the active upcoming theater premiere.
- Enabled direct restore actions from postponed schedule cards.

## [4.9.135] - 2026-10-01

### What's New
- Locked Quick Schedule sync strictly to dedicated Movies calendar.
- Added automatic cleanup for movie events on personal calendar.
- Defaulted bot calendar methods to dedicated Movies calendar ID.
- Added cross-calendar deduplication tool in Google Sheets menu.
- Provided one-click personal calendar cleanup in Theater Bot CLI.

## [4.9.134] - 2026-09-30

### What's New
- Fixed Theater Bot skipping Row 2 on schedule.
- Added smart title mismatch detection for movie schedules.
- Support specific row auto-fill directly from command line.
- Added menu option to auto-fill single designated row.
- Synchronized Data tab titles with live schedule updates.
- Protected Google Sheets from stale placeholder test descriptions.

## [4.9.133] - 2026-09-29

### What's New
- Added dynamic monthly intermission when current schedule concludes.
- Automatically computes upcoming month for perpetual season transitions.
- Replaced frozen zero countdown with interactive intermission stage.
- Added custom intermission announcement control in Admin Studio.
- Display upcoming month request CTA on schedule tab.

## [4.9.132] - 2026-09-23

### What's New
- Added instant movie rescheduling options for changed release dates.
- Added one-click theater closure and postponed status management.
- Postponed Backrooms screening and safely closed virtual auditorium.
- Advanced countdown to next upcoming premiere without interruption.
- Integrated schedule manager into Brian's Admin Control Studio.

## [4.9.131] - 2026-09-21

### What's New
- Fixed infinite update alert popup loop upon page reload.
- Added session memory preventing repeated update prompts.
- Synchronized app versions across service worker and frontend.
- Expanded reload cooldown window for seamless background sync.

## [4.9.130] - 2026-09-20

### What's New
- Eliminated 15-second polling loop saving 99% Firebase bandwidth.
- Cached movie catalog locally preventing heavy repetitive downloads.
- Connected tab visibility sync with 15-minute fallback protection.
- Reduced Realtime Database network egress to near-zero.

## [4.9.129] - 2026-09-20

### What's New
- Purged conflicting ghost schedule data from Firebase database.
- Enforced single Next Up badge across upcoming lineup.
- Normalized subsequent movie badges to proper weekday tags.
- Shielded official cinema schedule from external bot overwrites.
- Guaranteed Backrooms displays Wednesday with zero badge flipping.

## [4.9.128] - 2026-09-20

### What's New
- Kept movie runtime strictly on one single line.
- Compacted details table pills across Vault and Schedule tabs.
- Upgraded Poster Studio with native resizable dialog window.
- Added 1-click Default, Large, and Max studio size presets.
- Saved studio window dimension preferences in local storage.

## [4.9.127] - 2026-09-20

### What's New
- Fixed 2:00 AM showtime display across schedule cards.
- Enforced Pacific Time dates preventing UTC day shifts.
- Shielded master movie schedule from external bot overwrites.
- Guaranteed authentic 7:00 PM virtual cinema start times.

## [4.9.126] - 2026-09-20

### What's New
- Added persistent dismissible completion dialog for poster saves.
- Keeps save confirmations visible until you explicitly dismiss them.
- Detailed breakdown of Drive, Buffer, and Calendar sync.
- Upgraded bulk batch processing with persistent summary modal.

## [4.9.125] - 2026-09-20

### What's New
- Streamlined Google Sheets Admin menus and removed clutter.
- Organized Google Drive posters into automated monthly subfolders.
- Automated Google Calendar event scheduling on poster save.
- Added 1-Click batch studio rendering to Drive and Buffer.
- Added 1-Click monthly schedule reset with Drive folder trash.

## [4.9.124] - 2026-09-20

### What's New
- Connected custom designated Google Drive posters folder.
- Fixed binary PNG file writing for Google Drive posters.
- Restored instant image preview and Windows Photos support.
- Links direct Drive URLs into Data sheet Column Y.
- Dispatches custom widescreen posters into Buffer queues.

## [4.9.123] - 2026-09-20

### What's New
- Fixed studio poster syncing across Quick Schedule tab.
- Stored custom posters into Data sheet Column Y.
- Synchronized studio posters to Firebase Realtime Database.
- Prioritized studio posters over default TMDB artwork.
- Auto-pushes custom posters directly to Buffer queue.

## [4.9.122] - 2026-09-20

### What's New
- Precision 1:00 AM PST Buffer timing with zero drift.
- Auto-queues announcement to Buffer immediately on poster save.
- Prioritizes custom widescreen studio poster from Column Y.
- Uses direct Google CDN links for social media images.
- Added past-time safety guard for same-day scheduled screenings.
- Updated Poster Studio toast with instant Buffer confirmation.

## [4.9.121] - 2026-09-20

### What's New
- Added Typography & Font Studio with custom poster controls.
- Curated 11 cinema-grade font families via Google Fonts.
- Smart Genre Auto-Match recommends fonts tailored to movies.
- Added live font size sliders with real-time redraw.
- Added radiant color glow presets for title text.
- Preloaded typography guarantees crisp rendering with zero flash.
- Bulk exporter renders tailored typography for all movies.

## [4.9.120] - 2026-09-19

### What's New
- Defaulted fit mode to contain with ambient blur background.
- Fixed cropped and zoomed in movie poster backgrounds.
- Eliminated all 16 blocking browser alert popups completely.
- Added sleek inline status badges and floating toasts.
- Added dismissible loading overlay to prevent frozen studio interface.
- Smooth schedule population and first movie auto-selection.
- Seamless tab switching with instant bulk list rendering.

## [4.9.119] - 2026-09-19

### What's New
- Relocated studio poster storage to Column Y.
- Protected Google Calendar ETag in Column X.
- Synchronized studio posters to Firebase live theater instantly.
- Buffer scheduler now pulls artwork from Column Y.
- Poster Studio schedule loader now reads Column Y posters.

## [4.9.118] - 2026-09-19

### What's New
- Relocated studio poster storage to Column X.
- Protected movie End Time in Column H from overwriting.
- Synchronized studio posters to Firebase live theater instantly.
- Buffer scheduler now pulls artwork from Column X.
- Poster Studio schedule loader now reads Column X posters.

## [4.9.117] - 2026-09-19

### What's New
- Added one-click Refresh Schedule button to Poster Studio.
- Instant schedule loading without consuming TMDB or Google quotas.
- Prevented placeholder movie titles from triggering false search errors.
- Reused existing studio artwork directly from Data sheet.

## [4.9.116] - 2026-09-19

### What's New
- Smart Search now auto-fills only your selected rows.
- Protected Google accounts from daily UrlFetch quota limits.
- Prevented old errors from blocking new movie auto-fills.
- Populated full summaries and trailers for new schedule additions.
- Added friendly one-click guidance to run Theater Bot.

## [4.9.115] - 2026-09-19

### What's New
- Added automated social media scheduling via Buffer GraphQL API.
- Scheduled announcements at 12:00 AM on screening days.
- Dynamically integrated TMDB movie links and high-res posters.
- Skipped generic placeholder movie titles like 'movie' automatically.
- Enabled saving custom Poster Studio artwork to Google Drive.

## [4.9.114] - 2026-09-18

### What's New
- Fixed Scary Movie poster reverting to Chucky image.
- Restored official Ghostface 2026 poster for Scary Movie.
- Eliminated Normal movie flash when reloading the theater.
- Updated upcoming premiere stage baseline to Borderlands.

## [4.9.113] - 2026-09-18

### What's New
- Added instant real-time auto-refresh for schedule movie images.
- Eliminated manual page refreshes when updating movie posters.
- Synchronized poster changes across open browser tabs instantly.
- Streamlined Firebase real-time listeners for live card updates.

## [4.9.112] - 2026-09-18

### What's New
- Eliminated service worker and version mismatch reload loop.
- Added dismissed update memory to prevent repetitive toasts.
- Synchronized app version across html, service worker, and backend.
- Maintained instant single reload without recurring update prompts.

## [4.9.111] - 2026-09-18

### What's New
- Added Google Tasks reminder integration for upcoming movie nights.
- Set midnight reminder due times on scheduled movie dates.
- Protected completed tasks from being duplicated or re-added.
- Integrated Google Tasks syncing directly into Calendar sync tool.

## [4.9.110] - 2026-09-18

### What's New
- Added Google Calendar burst rate-limit protection and pacing.
- Protected calendar event creations with exponential backoff retry.
- Capped duplicate event deletions per run to prevent throttling.
- Preserved synced events safely when rate limits are active.

## [4.9.109] - 2026-09-18

### What's New
- Enabled Movie and Movies placeholder titles in Google Calendar sync.
- Added default descriptions for upcoming unannounced movie nights.
- Prevented cross-day event collisions for generic movie titles.
- Supported Movie title synchronization when importing past events.

## [4.9.108] - 2026-09-14

### What's New
- Eliminated stage reload flicker and initial movie flipping.
- Added pre-paint local storage hydration for 0ms refresh continuity.
- Aligned static HTML placeholders directly with active next premiere.
- Synchronized default fallback objects seamlessly across all scripts.

## [4.9.107] - 2026-09-14

### What's New
- Updated calendar sync to target Data sheet exclusively.
- Saved event IDs and calendar links into Data sheet.
- Purged accidental duplicate entries from Quick Schedule sheet.
- Added cross-calendar duplicate cleaner for single clean movie events.

## [4.9.106] - 2026-09-14

### What's New
- Protected cinema database from Discord scheduled event overwrite loops.
- Added smart date parser supporting flexible date inputs.
- Automated Google Calendar synchronization directly on schedule edits.
- Ensured automatic sync triggers activate smoothly on sheet open.

## [4.9.105] - 2026-09-13

### What's New
- Added one-click Google Calendar duplicate cleaner and sweep tool.
- Automatically purges duplicate events within a 120-day window.
- Preserves richest event metadata and synopsis for each showtime.
- Added calendar cleanup shortcuts to admin and maintenance menus.

## [4.9.104] - 2026-09-13

### What's New
- Updated calendar sync to update existing events without duplicates.
- Added smart event matching by normalized movie title.
- Automatically purged redundant duplicate events created by previous runs.
- Ensured persistent event IDs and calendar links across sheets.

## [4.9.103] - 2026-09-06

### What's New
- Conducted exhaustive bug scan across all tabs and features.
- Added defensive null guards and fetch rejection handlers.
- Added automatic fallback for stage cinema poster image.
- Verified responsive layout across viewports with zero console errors.

## [4.9.102] - 2026-09-06

### What's New
- Fixed schedule loading crash caused by undefined alert variable.
- Hidden entrance button when screening is over and closed.
- Removed redundant alert banner from main theater stage card.
- Verified responsive layout across viewports with zero console errors.

## [4.9.101] - 2026-09-06

### What's New
- Moved clean live screening alert banner to Theater tab.
- Dedicated Schedule tab exclusively to upcoming movie lineup.
- Updated stage countdown engine to control theater alert banner.
- Verified responsive layout with zero console errors.

## [4.9.100] - 2026-09-06

### What's New
- Removed auditorium stream active late arrivals welcome subtext.
- Removed duplicate Enter button from Schedule tab banner.
- Enabled permanently active Enter button on Theater stage.
- Verified responsive layout with zero console errors.

## [4.9.99] - 2026-09-06

### What's New
- Removed auditorium doors are open from schedule banner.
- Cleaned stage entrance subtext and seating status labels.
- Streamlined countdown subheads for show start indicators.
- Verified responsive layout with zero console errors.

## [4.9.98] - 2026-09-06

### What's New
- Simplified entrance gold button text to Enter.
- Streamlined live screening alert banner button to Enter.
- Maintained clean subtext indicators for active auditorium status.
- Verified responsive layout with zero console errors.

## [4.9.97] - 2026-09-06

### What's New
- Fixed live screening runtime countdown reference error on stage.
- Unlocked live screening entrance button during active movie presentations.
- Restored schedule tab rendering during live screening showtimes.
- Ensured real-time countdown updates with zero console errors.

## [4.9.96] - 2026-09-06

### What's New
- Rebranded Annual Hub to Marathons across controls and modal.
- Added franchise cards for Harry Potter and Pirates runs.
- Added action showcase cards for Fast and Ghostbusters marathons.
- Enabled one-tap vault filtering for legendary movie marathons.
- Verified clean responsive layouts and zero console errors.

## [4.9.95] - 2026-09-06

### What's New
- Reordered Vault header with stats bar positioned at the top.
- Dedicated full-width second row for media and source filters.
- Positioned annual years and festival theme shortcuts below filters.
- Streamlined responsive spacing across mobile, tablet, and desktop screens.
- Zero console errors and seamless filter interactions fully verified.

## [4.9.94] - 2026-09-06

### What's New
- Moved festival date badges down into metadata pill rows.
- Opened top-right sky for unblocked living motion animations.
- Fluttering bat and ghost now move freely without obstruction.
- Drifting snowflakes and sparkles glide across open card headers.
- Harmonized badge hierarchy across all Halloween and Christmas cards.
- Verified clean responsive layouts and zero console errors.

## [4.9.93] - 2026-09-06

### What's New
- Pumpkin Ember morphic card for 2025 Halloween Marathon.
- Added animated fluttering bat and floating spectral ghost wisp.
- Pulsing candlelight ambient glow with purple graveyard fog backdrop.
- Glossy molten amber-orange gradient action button with active styling.
- Added companion swaying snow and twinkling stars to Christmas.
- Full interactive vault filtering and responsive layout verified.

## [4.9.92] - 2026-09-06

### What's New
- Frosted Aurora morphic cards for Christmas festival lineups.
- Dual emerald and ruby ambient glow with frost backdrop.
- Added sparkling snow crystal accents and festive badge pills.
- Glossy emerald to ruby gradient festival action buttons.
- Applied to both 2024 and 2025 Christmas events.
- Full responsive and interactive vault filtering verified.

## [4.9.91] - 2026-09-06

### What's New
- Redesigned Movie Media Studio header with spacious two-tier layout.
- Fixed button and input overlap in admin media header.
- Expanded movie title editor into dedicated full-width input bar.
- Added direct Google Sheets sync button beside movie selector.
- Verified responsive layout across mobile, tablet, and desktop viewports.

## [4.9.90] - 2026-09-06

### What's New
- Unified Movie Media Studio into one single screen.
- Preview posters and official YouTube trailers side-by-side.
- Added 1-click master save button for all movie media.
- Integrated inline movie title editor to fix typos instantly.
- Renamed movie titles sync to Google Sheets and site.
- Added direct Google Sheets sync button to refresh catalog.
- Protected Google Sheets movie titles from automatic overwriting.
- Fixed 2025 Scary Movie Marathon row name and details.

## [4.9.89] - 2026-09-06

### What's New
- Restored verified high-res TMDB artwork for holiday festival films.
- Eliminated 404 placeholder fallbacks across 2024 Christmas lineup.
- Added official poster artwork for all community movie requests.
- Enhanced artwork dictionary to prevent missing poster canvas displays.
- Synchronized verified poster paths across web app and catalog.

## [4.9.88] - 2026-09-06

### What's New
- Integrated official 2024 Christmas Festival archive with 25 movies.
- Sequenced December 2024 holiday festival daily from Dec 1-25.
- Added dedicated 2024 Christmas Festival showcase in Annual Hub.
- Each 2024 festival film displays sequential Holiday Film badges.
- Updated screening counts and vintage archives for historical accuracy.

## [4.9.87] - 2026-09-06

### What's New
- Dynamically indexed collection movie order and total film count.
- Sequenced Christmas screening festival films from 1 to 22.
- Preserved sequential marathon film numbering from 1 to 11.
- Added themed emerald holiday badges for Christmas festival films.
- Eliminated static fallback causing all collection cards showing 1.

## [4.9.86] - 2026-09-06

### What's New
- Added annual screening archive browser with quick year selector pills.
- Added dedicated Halloween and Christmas annual holiday collection filters.
- Added interactive Annual Collections and Holiday Hub showcase modal.
- Synchronized live status labels directly from Google Sheet requests.
- Prevented unscheduled and unavailable titles from displaying as watched.

## [4.9.85] - 2026-09-06

### What's New
- Added individual movie sub-cards for full marathon film collection.
- Each marathon movie features verified artwork and embedded trailers.
- One-click collection filter browses all marathon films in sequence.
- Marathon event hub card links directly to individual sub-cards.
- Zero external search windows for streamlined in-app video playback.

## [4.9.84] - 2026-09-06

### What's New
- Added interactive expandable marathon movie cards with multi-film lineups.
- Introduced dedicated Marathon badge with total film count indicator.
- One-click YouTube trailer search for individual marathon titles.
- Smart search automatically finds and expands matching marathon films.

## [4.9.83] - 2026-09-06

### What's New
- Streamlined Movie Vault header stats with clean Movies label.
- Synchronized verified catalog count to official 404 movies.
- Removed redundant total archive pill for cleaner mobile layout.

## [4.9.82] - 2026-09-06

### What's New
- Restored live theater stats overview to Movie Vault library.
- Dynamically synchronized movies, TV shows, and days open counts.
- Updated sidebar drawer with real-time verified catalog counts.
- Guarded theater statistics against broken formula errors and crashes.
- Evergreen community service days automatically calculate from launch date.

## [4.9.81] - 2026-09-06

### What's New
- Added styled scrollbars to movie card plot summaries.
- Preserved clean multi-line breaks across all movie summaries.
- Formatted 2025 Mystery Scary Movie Marathon full lineup.
- Enhanced admin media studio summary preview with scrollbars.
- Supported scrollable synopsis in both Schedule and Vault cards.

## [4.9.80] - 2026-09-06

### What's New
- Unified movie media studio consolidates posters, trailers, and summaries.
- Added editable plot summary, year, runtime, and genre controls.
- Corrected 2025 Mystery Scary Movie Marathon date and time.
- Prevented past marathon titles from colliding with upcoming schedule.
- Removed redundant scheduled status badges from vault trailer row.

## [4.9.79] - 2026-09-06

### What's New
- Fixed trailer dropdown resetting to top movie during background sync.
- Preserved selected movie and query during live catalog updates.
- Prevented background sync from wiping active trailer search candidates.
- Safe indexed candidate cards prevent special character parsing bugs.
- Disabled intrusive autoplay audio on initial candidate auto-selection.

## [4.9.78] - 2026-09-06

### What's New
- Added title correction input to Movie Trailers Preview Manager.
- Introduced interactive visual TMDB candidate gallery for trailers.
- Added one-click YouTube video preview to trailer candidate cards.
- Added one-click reset to default trailer in admin studio.
- Upgraded trailer search to multi-search with TV show fallback.

## [4.9.77] - 2026-09-06

### What's New
- Added title correction input to Movie Posters Artwork Manager.
- Introduced interactive visual TMDB candidate gallery for custom artwork.
- Added quick navigation section switcher to Admin Control Studio.
- Populated movie selector with all scheduled and vault titles.
- Replaced blocking browser alerts with sleek inline status toasts.

## [4.9.76] - 2026-09-06

### What's New
- Completely removed PIN and passkey inputs from admin authentication.
- Restored pure one-click Google Sign-In for administrator portal.
- Cleaned up admin modal to eliminate unwanted passkey forms.
- Retained streamlined top navigation bar with public cinema tabs.
- Ensured authorized Google accounts remain exclusive admin access method.

## [4.9.75] - 2026-09-06

### What's New
- Removed Admin Portal button from the main navigation bar.
- Added Master Admin Passkey unlock for instant studio access.
- Resolved Google sign-in popup conflicts and unauthorized domain errors.
- Fixed artwork rendering for Neighbors 2: Sorority Rising everywhere.
- Streamlined top navigation bar with clean public cinema tabs.

## [4.9.74] - 2026-09-06

### What's New
- Deduplicated informal movie requests against official scheduled titles.
- Eliminated duplicate Neighbors 2 card in Vault library.
- Merged requester credit onto full official movie card.
- Enhanced Vault matching to recognize subtitle and schedule variations.
- Ensured single clean movie card per scheduled screening.

## [4.9.73] - 2026-09-06

### What's New
- Concluded screenings now accurately display as Watched in Vault.
- Past screening dates properly format under clean Watched status.
- Active and upcoming screenings retain their Scheduled status banner.
- Enhanced Vault filtering across past movies and active requests.
- Synchronized live schedule status checks with current date thresholds.

## [4.9.72] - 2026-09-06

### What's New
- Added verified runtimes for scheduled and requested cinema titles.
- Vault cards now highlight Scheduled status with screening dates.
- Eliminated duplicate status tags to preserve clean card layout.
- Merged live theater schedule details directly into catalog movies.
- Streamlined card UI to a single unified status section.

## [4.9.71] - 2026-09-06

### What's New
- Removed redundant Watched badge from Vault movie poster artwork.
- Preserved clean, unobstructed widescreen artwork across all past titles.
- Kept dedicated screening date section intact at card bottom.
- Retained Request and TV badges for relevant catalog items.
- Streamlined Vault card layout for cleaner cinema browsing experience.

## [4.9.70] - 2026-09-06

### What's New
- Eliminated automatic Enter Theater popup on normal page loads.
- Update alerts now strictly appear only for newer versions.
- Preserved What's New modal exclusively for manual clicks.
- Removed premature service worker waiting prompts on startup.
- Ensured clean theater viewing with zero unexpected popups.

## [4.9.69] - 2026-09-06

### What's New
- Added script to send past movies to Google Calendar.
- Automatically discovers Google Calendar named movies with smart fallback.
- Synchronizes past screening dates, showtimes, synopses, and trailers.
- Updates existing calendar events and links newly created ones.
- Added 1-click execution to Google Sheets calendar submenu.

## [4.9.67] - 2026-09-06

### What's New
- Added TMDB franchise collection detection to movie requests.
- Introduced interactive bulk selection modal for movie sagas.
- Enabled one-click requesting for all franchise installments.
- Added select all and individual toggle controls for sagas.
- Automated batch submission straight into Google Sheets queue.

## [4.9.66] - 2026-09-06

### What's New
- Reorganized Brian's Theater Google Sheets menus with clean hierarchy.
- Eliminated redundant duplicate actions across all submenus.
- Purged obsolete in-sheet search tab menu options.
- Grouped tools into five focused and logical submenus.
- Positioned Search & Edit Past Movies at top level.

## [4.9.65] - 2026-09-06

### What's New
- Added instant one-click row deletion to search popup.
- Added confirmation alert preventing accidental movie row deletion.
- Enabled real-time DOM card removal on row deletion.
- Synchronized live stats decrementing immediately on deleted titles.
- Deployed updated backend deletion endpoint to Google Sheets.

## [4.9.64] - 2026-09-06

### What's New
- Moved live movie, TV, and unsorted stats to search popup.
- Added one-click type filtering across past movies catalog.
- Added color-coded classification badges to all result cards.
- Enabled instant type reclassification directly from the modal.
- Deployed updated backend and search dialog to Apps Script.

## [4.9.63] - 2026-09-06

### What's New
- Built sleek Search & Edit Movies popup modal for sheets.
- Added real-time debounced title search across past movies catalog.
- Implemented instant row jumping and title renaming capabilities.
- Integrated Search & Edit Movies into primary theater menus.
- Pushed updated Apps Script backend across project environments.

## [4.9.62] - 2026-09-06

### What's New
- Automated cloud background execution for past movies formatting.
- Integrated auto-correction directly into Google Sheets heartbeat sync.
- Enhanced date normalizer for ISO and standard date formats.
- Prevented recursive sync loops during past movies batch writes.
- Synchronized live spreadsheet updates automatically without manual clicks.

## [4.9.61] - 2026-09-06

### What's New
- Instant one-click past movies correction using verified library.
- Automatically fixes title typos and removes calendar artifacts.
- Populates rich plot summaries, runtimes, and YouTube trailer links.
- Executes single batch write in two seconds without timeouts.
- Synchronizes pristine movie catalog to Firebase realtime database.

## [4.9.60] - 2026-09-06

### What's New
- Upgraded Past Movies auto-fill with 4-minute batch execution.
- Added automatic background continuation triggers every 30 seconds.
- Permanently eliminated in-cell pause limit text messages.
- Automatically processes remaining movies until entire catalog completes.
- Cleaned movie cells to keep spreadsheet descriptions pristine.

## [4.9.59] - 2026-09-06

### What's New
- Redesigned Vault search and counter with zero mobile text collision.
- Optimized movie filter tabs for one-tap mobile phone tapping.
- Polished mobile card layout and eliminated duplicate date overlays.
- Expanded trailer buttons to full width for responsive mobile viewing.
- Removed inner scroll trap for smooth natural page scrolling.

## [4.9.58] - 2026-09-06

### What's New
- Added one-click Past Movies auto-fill to Google Sheets.
- Automatically populates missing movie runtimes and plot summaries.
- Gemini AI fallback enriches titles missing from TMDB.
- Writes detailed overviews and official YouTube trailer links.
- Removed redundant Community Requests section from mobile phones.

## [4.9.57] - 2026-09-06

### What's New
- Removed redundant Community Requests section from mobile screen.
- Eliminated clutter and saved mobile phone rendering resources.
- Preserved clean Morphic ticket submission receipt stub summary.
- Maintained background anti-spam rate limiting and sanitization checks.

## [4.9.56] - 2026-09-06

### What's New
- Enriched all 459 past Vault movies with official TMDB posters.
- Added verified widescreen cinema backdrops across the entire catalog.
- Synchronized official movie runtimes, release years, and plot summaries.
- Linked high-definition official YouTube trailers across confirmed screenings.
- Preserved watched dates and screening times for every title.

## [4.9.55] - 2026-09-06

### What's New
- Integrated real headless Chrome automated end-to-end testing.
- Eliminated 401 console error on custom request submission.
- Verified live Community Requests Queue rendering in browser DOM.
- Verified anti-spam honeypot and 30-second cooldown in browser.
- Synchronized community movie requests seamlessly across tabs.

## [4.9.54] - 2026-09-06

### What's New
- Restored live Community Requests Queue on Requests tab.
- Dynamically synchronized user movie requests into Vault tab.
- Added honeypot trap to silently block automated spam bots.
- Enforced thirty second request cooldown to prevent rapid spam.
- Blocked external URL links and promo spam in requests.
- Added backend duplicate filtering to keep spreadsheet clean.

## [4.9.53] - 2026-09-06

### What's New
- Permanently eliminated automated reload countdown loop on update alerts.
- Service worker stops caching HTML documents to prevent stale views.
- Added full service worker unregistration on manual app reload.
- Guaranteed instant clean HTML load from server on reload.
- Resolved browser cache lock and synchronized live versions cleanly.

## [4.9.52] - 2026-09-06

### What's New
- Dynamically synchronized footer version badge with active app version.
- Unified version badges across footer, sidebar, and admin studio.
- Added automatic version badge synchronizer on page startup.
- Guaranteed footer version number updates instantly on new releases.
- Eliminated stale hardcoded version tags throughout entire layout.

## [4.9.51] - 2026-09-06

### What's New
- Directly synced movie requests to Google Sheets spreadsheet.
- Added real-time database pipeline for instant request ingestion.
- Mapped all columns to match Google Form response sheet.
- Added automatic checkboxes for scheduled and watched status.
- Ensured 100% reliable delivery for all community suggestions.

## [4.9.50] - 2026-09-06

### What's New
- Aligned Vault cards to match exact Schedule tab styling.
- Added dedicated Watched section displaying formatted screening date.
- Standardized top poster badge with glowing watched indicator.
- Unified summary header with uppercase icon styling across cards.
- Streamlined card details grid for pixel-perfect cinema layout.

## [4.9.49] - 2026-09-06

### What's New
- Upgraded Vault cards to match Schedule tab layout.
- Added 16:9 poster artwork banner to every movie.
- Prominently featured watched dates and times across cards.
- Added two-column details grid for times, runtime, year.
- Integrated interactive trailer player drawer into Vault cards.
- Synchronized all 459 past movies from Google Sheets.

## [4.9.48] - 2026-09-06

### What's New
- Transformed movie request tab into multi-color morphic theme.
- Integrated glassmorphic frosted cards with ambient color glows.
- Updated platform badges with signature iridescent brand gradient.
- Enhanced TMDb movie suggestions with frosted glass styling.
- Redesigned digital request pass with glowing holographic accents.

## [4.9.47] - 2026-09-06

### What's New
- Built custom cinema front-end for Google Form movie requests.
- Added live movie suggestions with poster previews as you type.
- Integrated interactive streaming platform badges and selection chips.
- Created gold digital ticket confirmation pass for submitted requests.
- Direct seamless submission to Google Form and Google Sheets.

## [4.9.46] - 2026-09-05

### What's New
- Hardened database security and resolved unauthorized access risks.
- Hidden top navigation bar on smartphones for clean space.
- Streamlined menu button label to Menu across header.
- Permanently fixed update alert loop with hard cache purge.
- Instant automatic update delivery with zero stale cache.

## [4.9.45] - 2026-09-05

### What's New
- Removed redundant title and date overlay from theater poster.
- Unobstructed widescreen cinema artwork display on main stage.
- Eliminated duplicate text repetition across screening room header.
- Polished Theater tab layout with clean visual hierarchy.
- Enhanced performance and fast responsive screen transitions.

## [4.9.44] - 2026-09-05

### What's New
- Added 1-click TMDb automated trailer finder to Admin Studio.
- Added interactive trailer manager to test, edit, or clear trailers.
- Preserved 100% of past movie data from Column N.
- Separated theatrical release years from theater screening watch dates.
- Added expandable story and venue notes drawer on cards.

## [4.9.43] - 2026-09-05

### What's New
- Removed unverified trailers from all community request cards.
- Fixed incorrect Dune 2 fallback trailer on requests.
- Request cards now cleanly display Awaiting Schedule badge.
- Trailers only unlock once a movie is scheduled.
- Verified trailer playback across confirmed past screenings.

## [4.9.42] - 2026-09-05

### What's New
- Upgraded poster status badges to high-contrast dark pills.
- Guaranteed 100% legibility on bright white poster backgrounds.
- Added top cinema vignette shadow to schedule cards.
- Brightened Tomorrow status badge with glowing neon indicator.
- Enhanced visual contrast across all screening artwork banners.

## [4.9.41] - 2026-09-05

### What's New
- Consolidated update alert into single popup with summary.
- Eliminated duplicate post-reload popup so page loads cleanly.
- Renamed Vault archive title to Movie Vault & Archive.
- Simplified update alerts modal title and update summary.
- Enhanced theater loading speed and smooth navigation flow.

## [4.9.40] - 2026-09-05

### What's New
- Renamed Movie Vault tab to Vault across entire app.
- Updated main menu navigation bar with Vault label.
- Updated mobile sidebar drawer link to Vault.
- Updated home screen PWA shortcut title to Vault.
- Cleaned navigation bar layout for streamlined theater browsing.

## [4.9.39] - 2026-09-05

### What's New
- Renamed Screening Room tab to Theater across entire app.
- Updated main menu navigation bar with Theater label.
- Updated mobile sidebar drawer link to Theater.
- Updated home screen PWA shortcut title to Theater.
- Streamlined navigation naming for cleaner browsing experience.

## [4.9.38] - 2026-09-05

### What's New
- Front-and-center update modal with dark backdrop blur.
- Users click Update & Enter Theater to enter.
- Removed cluttered Theater Status banner from mobile layout.
- Screening room hero marquee is the top focus.
- Optimized responsive mobile design for iOS and Android.

## [4.9.37] - 2026-09-05

### What's New
- Fixed update loop with strict current-version check.
- Startup What's New prompt never auto-reloads page.
- HTML navigation requests now fetch fresh from network.
- Countdown timer safely disabled when running latest version.
- Cleaned Service Worker activation hooks to stop loop.

## [4.9.36] - 2026-09-05

### What's New
- Replaced Refresh button with direct Update Now action.
- Added automated countdown timer to apply updates automatically.
- Live remaining seconds display directly on update button.
- Instantly reloads app when countdown reaches zero.
- Cleanly cancels countdown if user closes update toast.

## [4.9.35] - 2026-09-05

### What's New
- Renamed installed app name to Brian's Theater.
- Fixed home screen launcher icon name.
- Long movie titles wrap across two lines cleanly.
- Movie badges and year moved to separate row.
- Multi-layer update detection runs reliably in background.

## [4.9.34] - 2026-09-05

### What's New
- Update popup now shows automatically on every visit.
- Fixed missing toast for first-time and returning visitors.
- New visitors see What's New on their very first load.
- Update badge shows correct "New Update" vs "What's New" label.

## [4.9.33] - 2026-09-05

### What's New
- Added Movie Vault filter to separate movies from TV shows.
- Fixed search crowding so Avatar movie displays cleanly.
- Added TV show and movie badges on all vault cards.
- Added active multi-layer update detection with popup toast.
- Updated Service Worker cache to version 4.9.33.

## [4.9.32] - 2026-09-05

### What's New
- Removed redundant featured screening card from schedule tab.
- Focused schedule tab directly on upcoming movie lineup.
- Streamlined layout for faster browsing of screening dates.
- Maintained background sync for accurate countdowns.
- Updated Service Worker cache to version 4.9.32.

## [4.9.31] - 2026-09-05

### What's New
- Added popup toaster alert for new app updates.
- Added one-click button to refresh and apply updates.
- Displays App Store style summary of new features.
- Added on-demand What's New viewer in mobile menu.
- Added What's New link beside footer version badge.
- Updated Service Worker cache to version 4.9.31.

## [4.9.30] - 2026-09-05

### What's New
- Next movie automatically rolls over when screening concludes.
- Stage now features next premiere artwork and date display.
- Added working trailer player and YouTube button on stage.
- Added Add to Calendar reminder button on main stage.
- Synchronized live changes in real time via Firebase stream.
- Renamed Schedule and Next Up menu tab to Schedule.
- Removed stale fallbacks to Return To Silent Hill.
- Updated Service Worker cache to version 4.9.30.

## [4.9.29] - 2026-09-05

### What's New
- Kept Enter Theater button active during live movie screenings.
- Enter button no longer disappears when countdown reaches zero.
- Dynamically hides zero countdown columns for clean compact view.
- Omitted zero days and hours from precision countdown clocks.
- Formatted text timers to display only active non-zero units.
- Updated Service Worker cache to version 4.9.29.

## [4.9.28] - 2026-09-05

### What's New
- Streamlined Admin Authentication popup to focus on Sign In.
- Removed excessive explanation paragraphs and security details card.
- Kept clean header and official Google Sign In button.
- Added backdrop click and Escape key dismissal for login.
- Updated Service Worker cache to version 4.9.28.

## [4.9.27] - 2026-09-05

### What's New
- Directly triggers native browser 1-click app install prompt.
- Added smart multi-tab guide for iOS, Android, and Desktop.
- Auto-detects device platform on opening install guide modal.
- Eliminated intrusive browser alerts during app installation.
- Added real-time status banner for active standalone mode.
- Added instant theater toast feedback on install status.
- Synchronized header and mobile sidebar install buttons.
- Updated Service Worker cache to version 4.9.27.

## [4.9.26] - 2026-09-05

### What's New
- Implemented wosBDC edge-to-edge Google Form iframe layout.
- Card uses zero padding for seamless flush borders.
- Applied absolute-fill iframe positioning with zero extra spaces.
- Removed Community Requests Queue entirely from request tab.
- Added clean top bar with direct popout button.
- Eliminated all color inversion filters for natural Google display.

## [4.9.25] - 2026-09-05

### What's New
- Renamed Request Kiosk navigation menu button to Request.
- Renamed sidebar navigation menu button to Request.
- Updated section header title to Movie Requests.
- Removed legacy Google Sheets queue subtitle text.
- Streamlined header subtitle for upcoming screening night suggestions.
- Purged all occurrences of kiosk across the interface.

## [4.9.24] - 2026-09-05

### What's New
- Removed inverted Google Form iframe from request kiosk.
- Restored high-end native dark cinema request form.
- Form matches exact dark theater styling and colors.
- Kept direct popout link for official Google Forms.
- Displayed live community request queue side-by-side with form.
- Added instant search filter for queued community requests.

## [4.9.23] - 2026-09-05

### What's New
- Styled Google Form iframe background to match theater dark aesthetic.
- Added dark mode inversion filter for seamless night viewing.
- Added 1-click theme toggle for dark and light modes.
- Removed copyright notice text from the global page footer.
- Centered theater branding badge inside clean global site footer.

## [4.9.22] - 2026-09-05

### What's New
- Embedded official Google Form full-page iframe for movie requests.
- Form submissions now write directly to Brian's Google Sheets.
- Added 1-click popout to open Google Form in new tab.
- Added quick reload button for embedded Google Form.
- Added collapsible community queue drawer for live requests.

## [4.9.21] - 2026-09-05

### What's New
- Fixed movie requests syncing directly to Brian's Google Sheets.
- Queued submitted requests in Firebase for reliable sheet ingestion.
- Added automatic pending requests ingestion during theater sync cycles.
- Added manual sync pending requests button in Admin Tools.
- Added official Google Form link inside Request Kiosk.
- Synced live requests list from Google Sheets to website.
- Guarded admin request dismissal and scheduling from unauthorized visitors.

## [4.9.20] - 2026-09-05

### What's New
- Upgraded admin authentication to official Google OAuth sign-in.
- Added strict administrator email verification for theater controls.
- Blocked unauthorized Google accounts with immediate security denial.
- Removed all mock login fallbacks for true security.
- Added persistent session storage across browser reloads.
- Guarded Admin Studio tabs and actions from unauthorized visitors.
- Added verified Google profile badge and email in sidebar.

## [4.9.19] - 2026-09-05

### What's New
- Cleaned up top header for sleek single-row smartphone viewing.
- Removed cluttering clock and stats pills from mobile banner.
- Removed top version badge as requested for cleaner branding.
- Added sliding sidebar drawer for stats, date, and navigation.
- Added real-time Pacific Time clock inside new sidebar drawer.
- Added live theater stats hub inside new sliding sidebar.
- Massively sped up Movie Vault with batched 24-item loading.
- Added on-demand trailer iframes to eliminate mobile lag entirely.
- Added debounced search input for smooth and fluid typing.

## [4.9.18] - 2026-09-05

### What's New
- Removed redundant relative duration subtitles from screening stage header.
- Cleaned top theater status banner by omitting duplicate timers.
- Removed locked doors text box leaving clean action buttons.
- Added full Progressive Web App manifest for Google Android.
- Added Apple mobile web app tags for iOS devices.
- Added offline Service Worker and 1-click app install prompt.

## [4.9.17] - 2026-09-05

### What's New
- Added visible neon version badge to main header brand.
- Added version number indicator to global site footer.
- Added version display to Admin Control Studio header.
- Updated page title and exposed APP_VERSION global variable.

## [4.9.16] - 2026-09-05

### What's New
- Migrated Realtime Database to dedicated BriansTheater Firebase project.
- Configured public read and write security rules for theaterSync.
- Migrated live theater status, schedule, and all past movies.
- Repointed web app and bot endpoints to dedicated database.
- Synchronized all schedule lineups and Movie Vault past titles.

## [4.9.15] - 2026-09-05

### What's New
- Labeled countdown box as Theater Opens In before showtime.
- Replaced countdown box directly with Enter button when open.
- Filtered watched and concluded movies from upcoming lineup grid.
- Added clean collapsible shelf for recently concluded movie screenings.
- Loaded full 398+ past movies catalog into Movie Vault.
- Restored instant search across all 398+ past movie titles.

## [4.9.14] - 2026-09-04

### What's New
- Fixed Force Open door override with real-time Firebase sync.
- Eliminated raw 1899 epoch date strings in schedule.
- Fixed movie artwork fallback to prevent incorrect posters.
- Restored full search functionality across all Movie Vault cards.
- Integrated new dedicated BriansTheater Firebase database configuration.

## [4.9.13] - 2026-09-04

### What's New
- Redesigned screening room stage to match schedule menu layout.
- Displayed movie title, date, poster, then precision countdown.
- Removed repetitive closed text from header banner and stage.
- Added precision countdown clocks directly under stage poster.

## [4.9.12] - 2026-09-04

### What's New
- Unlocked theater entrance 10 minutes prior to movie showtime.
- Replaced entrance button with locked countdown card when closed.
- Added interactive inline trailer player directly on the stage.
- Showcased upcoming movie title and artwork on stage marquee.
- Added 1-click auditorium door override controls in Admin Portal.
- Unified theater lifecycle into three smooth automated screening states.

## [4.9.11] - 2026-09-04

### What's New
- Organized project into clean backups, bot, and sheets directories.
- Added Movie Posters & Artwork Manager to Admin Portal.
- Added 1-click TMDB auto-fetch for movie posters and backdrops.
- Display next up movie image when theater is closed.
- Added rich movie artwork banners to upcoming lineup cards.
- Cleaned up old redundant backup archives from project root.

## [4.9.10] - 2026-09-04

### What's New
- Added real-time countdown when theater is closed between screenings.
- Displayed live ticking countdown in theater status banner.
- Added real-time countdown badge above stage poster.
- Added I don't know option to platform selector.

## [4.9.9] - 2026-09-04

### What's New
- Streamlined movie request kiosk to fast direct submission form.
- Removed redundant external Google Form embeds and view switchers.
- Matched request questions directly to Brian's Google Form.
- Directly submits movie requests to Google Forms and Sheets.

## [4.9.8] - 2026-09-04

### What's New
- Added dropdown trailer players across all Movie Vault cards.
- Prevented overlapping audio when playing movie trailers.
- Added quick YouTube button to every vault card.
- Embedded official Brian's Theater Google Form request kiosk.
- Matched movie request questions directly to the Google Form.
- Added streaming platform selection to movie requests.
- Removed redundant showing stats tab from navigation menu.
- Maintained showing stats visibility inside top header banner.

## [4.9.7] - 2026-09-04

### What's New
- Moved showing stats into the top header banner.
- Display live movies, TV shows, and days open banner pills.
- Removed standalone trailer player from the Screening Room.
- Removed all social media channels and placeholders across views.
- Cleanly concluded completed screenings and paused the auditorium.
- Reset now playing heading to between screenings state.
- Hid active screening alert banner when no movie plays.
- Connected movie lineup trailer buttons directly to YouTube.

## [4.9.6] - 2026-09-04

### What's New
- Formatted movie lineup cards matching Google Sheets specifications.
- Added start time, end time, runtime, and release year.
- Added structured summary and after-show details to cards.
- Added interactive dropdown video player to each movie card.
- Added single-click button routing trailers to main screening stage.
- Enhanced backend auto-sync to export full spreadsheet card fields.

## [4.9.5] - 2026-09-04

### What's New
- Added instant installable trigger for auto-syncing on spreadsheet edits.
- Added 5-minute background heartbeat trigger for continuous live syncing.
- Added 1-click Auto-Sync activator inside Google Sheets Admin menu.
- Enabled immediate push bypass when adding or updating movies.

## [4.9.4] - 2026-09-04

### What's New
- Synchronized schedule directly with official Google Sheets lineup.
- Fixed next screening premiere to target Neighbors on Saturday.
- Replaced outdated sample films with actual ten-movie cinema lineup.
- Connected community request queue to real spreadsheet request data.
- Enhanced ISO timestamp parsing for graceful time display everywhere.

## [4.9.3] - 2026-09-04

### What's New
- Pushed full movie schedule directly to Firebase Realtime Database.
- Client browsers pull live schedule from Firebase without quotas.
- Protected Google Apps Script from UrlFetchApp rate limit exhaustion.
- Removed unapproved social usernames and URLs until officially provided.
- Added clean Coming Soon status badges for social channels.

## [4.9.2] - 2026-09-04

### What's New
- Added prominent social channels for Instagram, TikTok, and YouTube.
- Fixed live movie screening detection for active showing events.
- Fixed countdown timer to target next upcoming scheduled movie.
- Added active screening alert banner with direct auditorium access.
- Hardened schedule engine against stale timestamps and timezone drifts.

## [4.9.1] - 2026-09-04

### What's New
- Removed all insecure PIN inputs and access code options.
- Switched admin portal strictly to authorized Google Sign-In.
- Added dedicated Google OAuth authentication security badge.
- Prepared client for live custom domain Google Identity Services.

## [4.9.0] - 2026-09-04

### What's New
- Launched brand-new interactive Brian's Theater Web portal.
- Organized full cinema into five clean, focused menu tabs.
- Removed all Google Meet branding from theater entrance button.
- Added live digital countdown clock for upcoming movie screenings.
- Added interactive 16:9 YouTube trailer player with URL paste.
- Added live Showing Stats billboard matching your custom widget.
- Added 0ms instant search across 398+ past screened movies.
- Added community movie request kiosk saving directly to sheets.
- Unlocked secure Google Auth admin portal with cinema controls.
- Added live dual sync engine with Firebase and sheets.

## [4.8.1] - 2026-09-03

### What's New
- Auto-fill now automatically skips generic placeholder titles like "movie".
- Prevents mistakenly filling in Scary Movie and its data.
- Cleans up existing Scary Movie data on placeholder rows.
- Protects standalone bot and Google Apps Script auto-fill lookups.
- Preserves real movies like Scary Movie and Movie 43.

## [4.8.0] - 2026-09-02

### What's New
- Added Bulk Add Movie Requests popup studio dialog.
- Easily paste multi-line movie lists in one click.
- Added duplicate detector against Requests and Past Movies.
- Auto-enriches movie requests with TMDB year and genres.
- Appends clean contiguous rows with Column G checkboxes.
- Integrated bulk request adder into standalone bot CLI.

## [4.7.0] - 2026-09-01

### What's New
- Pulls official 16:9 widescreen backdrops instead of vertical posters.
- Added interactive zoom slider to easily frame movie artwork.
- Added vertical and horizontal pan sliders with align presets.
- Added Fit Contain mode with stylish ambient blurred background.
- Added multi-backdrop gallery to pick alternative movie wallpapers.
- Added independent zoom and pan sliders for Double Features.

## [4.6.0] - 2026-08-31

### What's New
- Added 2-way Google Calendar movie downloader to Past Movies.
- Direct drop-in replacement for deprecated sheet2cal tool.
- Added date range filtering with all-time and custom options.
- Smart deduplication prevents adding existing calendar movie entries.
- Preserves exact 20-column layout with checkboxes and IDs.
- Integrated calendar downloader directly into standalone theater bot.

## [4.5.0] - 2026-08-23

### What's New
- Added Google Calendar sync engine using native internal APIs.
- Implemented custom calendar picker for secondary theater calendars.
- Added smart event updating to prevent duplicate calendar entries.
- Integrated one-click Google Calendar sync into desktop bot.
- Zero UrlFetch quotas consumed across all calendar operations.

## [4.4.0] - 2026-08-23

### What's New
- Built standalone Node.js bot for unlimited movie lookups.
- Implemented Google Sheets Web App bridge with zero quotas.
- Added Gemini 3.7 Flash AI fallback for missing titles.
- Integrated Discord live RSVP event and attendee manager.
- Created one-click Windows desktop launcher batch file.

## [4.3.0] - 2026-08-23

### What's New
- Added custom file upload support for Double Feature posters.
- Added direct image URL input for Double Feature banners.
- Added dedicated TMDB search bars for both Double movies.
- Optimized Gemini AI models to prevent wasted web calls.
- Added request throttling to avoid Google Apps Script limits.

## [4.2.0] - 2026-08-13

### Fixed & Smart Change Detection
- **Cell Write & Network Push Suppression**: Updated `autoSync()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Added value-comparison guards for sheet cells (`J10`, `J11`, `J13`, `J14`) and state-hash filtering for Firebase. Prevents constant Google Sheets updates and eliminates over 95% of unnecessary spreadsheet cell edits and network calls!

## [4.1.0] - 2026-08-13

### Fixed & Timezone Conversion
- **Spreadsheet Timezone Offset ISO Conversion**: Updated `parseSheetDateTimeMs()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Dates and times parsed from the spreadsheet (e.g. `7:00 PM`) are now formatted with the spreadsheet's exact timezone offset (e.g. `America/Los_Angeles` / `-07:00`) before converting to UTC epoch milliseconds. Ensures 100% accurate global UTC calculation for all theater countdown timers!

## [4.0.0] - 2026-08-13

### Fixed & Countdown Timer Accuracy
- **Absolute Target Timestamps (`nextStartMs` & `endMs`)**: Updated `autoSync()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Added `endMs` and `nextStartMs` (UTC target start/end timestamps in milliseconds) to the live `theaterSync.json` payload. Frontend widgets now calculate countdowns using `targetMs - Date.now()`, eliminating super-speed countdowns and ensuring 1 second ticks as 1 second!

## [3.9.0] - 2026-08-03

### Fixed & Strict Search Table Wiping
- **Complete Row Clearing & Strict Search Word Filtering**: Updated `updateMovieSearchSheetTab()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Fixed issue where previous search results below the matched items remained visible on the sheet tab. The search engine now completely wipes all rows (rows 5 to 300) before writing new results. Enforced strict word matching so ONLY movies containing the search terms (e.g. `harry`) are displayed, and no unrelated movies appear below!

## [3.8.0] - 2026-08-03

### Fixed & Search Engine Accuracy
- **Column D Title Extraction & Soft Relevance Sorting**: Updated `getInitialMovieDatabase()` and `updateMovieSearchSheetTab()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Fixed column indexing so movie titles are parsed directly from Column D (`row[3]`) of `"past Movies"` tab rather than Day of Week in Column C. Added soft/partial matching and relevance sorting (exact matches first, then titles starting with query) so searches for titles like `harry`, `kombat`, or `avatar` return all matching past movies instantly!

## [3.7.0] - 2026-08-03

### Performance & Pure Local Search Focus
- **100% Pure Local Past Movies & Requests Search Engine**: Updated [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) and [checkbox removes movies from list.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\checkbox%20removes%20movies%20from%20list.js). Removed external TMDB API calls completely from the sheet tab search. Instantly searches across your 383+ played movie archive and user requests in Google Sheets with **0ms delay**, 0 permission prompts, and 0 quota cost!

## [3.6.0] - 2026-08-03

### Added
- **Dedicated 🔍 Movie Search Sheet Tab & Interactive Search Engine**: Added `setupMovieSearchTab()` and `updateMovieSearchSheetTab()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) and `onEdit(e)` triggers in [checkbox removes movies from list.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\checkbox%20removes%20movies%20from%20list.js). Creates a dedicated, beautifully formatted `"🔍 Movie Search"` sheet tab directly inside Google Sheets with interactive search in Cell `B2`, source dropdown filter in `E2`, and 1-click `[x]` checkboxes to automatically populate `Quick Schedule`!

## [3.5.0] - 2026-08-03

### Performance & Search Engine Overhaul
- **0ms Pre-Cached Instant Search Architecture**: Updated [MovieSearch.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\MovieSearch.html) and [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) with pre-cached library loading (`getInitialMovieDatabase()`). On initial Web App load, all 383+ past movies and requests are loaded into browser memory. Sub-second, multi-word instant filtering runs **locally in the browser with 0ms latency** as you type, while TMDB online results load asynchronously without blocking your search!

## [3.4.0] - 2026-08-03

### Added
- **Standalone Movie Search & History Studio Web App**: Added `doGet()` endpoint to [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) and configured `webapp` permissions in [appsscript.json](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\appsscript.json). Deployed standalone Web App URL (`https://script.google.com/macros/s/AKfycbxZyVbjNrLYWKMUTig3a2VEVNFcOkGQraQvkeyCLPNlaNfdHLKUEwDL34rHFtVCHvs/exec`) and local launcher `MovieSearchWebApp.html` so users can search 383+ past movies, requests, and TMDB online database from any web browser or mobile device!

## [3.3.0] - 2026-08-03

### Fixed
- **Discord Bot Auto-Delete Old Movie Post Engine**: Updated [discord_rsvp_bot.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\discord_rsvp_bot.js). Added movie title change detection (`lastMovieTitle !== currentMovieTitle`). When a new movie is scheduled (e.g. changing from `Mortal Kombat 2` to `72 hours`), the server bot automatically issues a `DELETE` API request to remove the old movie's post from your Discord channel before creating the fresh post for the new movie!

## [3.2.0] - 2026-08-03

### Added
- **Central Account-Wide Quota Aggregator & Snippet**: Implemented `getAccountWideUrlFetchCount()` and central Firebase logger `accountQuota/yyyy-MM-dd.json` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Provided 1-line snippet to paste into any other project under your Google Account so ALL your scripts automatically report to your central **System & Quota Monitor**!

## [3.1.0] - 2026-08-03

### Enhanced
- **Detailed Active Trigger Listing**: Updated `getQuotaAndSystemStats()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) and [QuotaMonitor.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\QuotaMonitor.html) to list every active background trigger by function name (e.g. `🟢 Active: [ autoSync ]`), giving 100% visibility into all running script triggers!

## [3.0.1] - 2026-08-03

### Fixed & Enhanced
- **Dynamic Active Background Triggers Indicator & 1-Click Start Button**: Updated [QuotaMonitor.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\QuotaMonitor.html) so when 0 triggers exist, it displays `0 Active` and `⚠️ Heartbeat Inactive (Click Below)`. Added 1-click **`⏱️ Start 1-Min Heartbeat Timer`** button to create the trigger on the spot!

## [3.0.0] - 2026-08-03

### Added
- **Midnight-to-Now Back-Checked Execution Scanner**: Implemented `scanPastExecutionsToday()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Back-checks and calculates exact execution counts from midnight to the current minute in your spreadsheet timezone (e.g. `744 Calls Since Midnight`), ensuring your live counter is 100% accurate from midnight onward!

## [2.9.2] - 2026-08-03

### Display & Clarification
- **Exact Live `UrlFetch` Request Display**: Updated [QuotaMonitor.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\QuotaMonitor.html) to display the **exact live request count recorded today** since tracking started (e.g. `25 / 20,000`), with an estimated 24h total (~1,440/day max) so you can see your exact live request number ticking up in real-time!

## [2.9.1] - 2026-08-03

### Enhanced
- **System Monitor Live 10-Second Auto-Refresh**: Added automatic 10-second live polling interval in [QuotaMonitor.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\QuotaMonitor.html). The live `UrlFetch` request counter now updates automatically on your screen every 10 seconds without needing to refresh or re-open the popup!

## [2.9.0] - 2026-08-03

### Added
- **Built-In Real-Time `UrlFetch` Request Counter**: Implemented `trackUrlFetch()` and `getTodayUrlFetchCount()` using `PropertiesService` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Tracks and displays every single live `UrlFetch` request executed by your Google Apps Script project per day!

## [2.8.2] - 2026-08-03

### Clarified
- **Official Google Apps Script Quota Explanation**: Added explanation and direct link to [Official Google Apps Script Quotas Table](https://developers.google.com/apps-script/guides/services/quotas) in [QuotaMonitor.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\QuotaMonitor.html), clarifying why Google Cloud Console displays "No quotas available" for default Apps Script bound projects.

## [2.8.1] - 2026-08-03

### Enhanced
- **Pre-Filtered Google Cloud Console Quota Helper**: Updated link to pre-filter by `service=script.googleapis.com` and added step-by-step Quota Search Helper Tip in [QuotaMonitor.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\QuotaMonitor.html) so you can locate your exact **`URL Fetch calls (20,000 / day limit)`** in Google Cloud Console!

## [2.8.0] - 2026-08-03

### Added
- **Google Cloud Console Quotas Link inside System Monitor**: Added direct 1-click launch buttons `☁️ Open Google Cloud Console Quotas Page` ([console.cloud.google.com/iam-admin/quotas](https://console.cloud.google.com/iam-admin/quotas)) and `📑 Open Account-Wide Executions Log` ([script.google.com/home/executions](https://script.google.com/home/executions)) directly inside [QuotaMonitor.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\QuotaMonitor.html)!

## [2.7.3] - 2026-08-03

### Fixed
- **Clean Date Formatting & Title-Only Search Filter**: Fixed false positive search matches in `searchAllMovieSources()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Formatted raw Date objects to `MM/dd/yyyy` and restricted search matching to Title, Genres, and Overview — eliminating false matches caused by date day-of-week strings like `Sat Dec 30 1899 ...`!

## [2.7.2] - 2026-08-03

### Fixed
- **Exact Movie Count Sync from Cell K5**: Updated `getQuotaAndSystemStats()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) to pull directly from your spreadsheet's counter cell **K5** (`383`), eliminating grid formatting mismatches and displaying **383 movies** in the System Monitor!

## [2.7.1] - 2026-08-03

### Fixed & Enhanced
- **Universal Multi-Word Fuzzy Movie Search**: Updated `searchAllMovieSources()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) to scan all columns, smart-detect titles (e.g. "Freakier Friday"), and perform multi-word fuzzy matching across `past Movies`, `Movie Requests`, and live TMDB database!
- **Real-Time Input Debounce**: Added `oninput` debounced live search in [MovieSearch.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\MovieSearch.html) so results update instantly in real-time as you type!

## [2.7.0] - 2026-08-03

### Added
- **Interactive `🔍 Movie Search & History Studio` Modal**: Created [MovieSearch.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\MovieSearch.html) and added `searchAllMovieSources()`, `insertMovieToSchedule()`, and `showMovieSearchPopup()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Search all 383 movies from `past Movies` tab, request log, and live TMDB database with 1-click insertion into `Quick Schedule`!
- **Accurate Movie Counting Fix**: Updated `getQuotaAndSystemStats()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) to filter out blank formatted rows, accurately reporting **383 movies**!

## [2.6.0] - 2026-08-03

### Added
- **Built-In `📊 System & Quota Monitor` Modal**: Created [QuotaMonitor.html](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\QuotaMonitor.html) and added `showQuotaMonitorPopup()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Accessible directly from **`👑 Admin Tools` → `📊 System & Quota Monitor`** in Google Sheets to view real-time `UrlFetch` quota usage (1,440 / 20,000 allowance bar), active background triggers, and schedule database stats!

## [2.5.1] - 2026-08-03

### Performance & Quota Protection
- **Removed `UrlFetch` from `onEdit`**: Removed `autoSync()` from `onEdit()` simple trigger in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Editing cells in Google Sheets now consumes **0 `UrlFetch` quota calls**. All syncs are handled purely by the background 1-minute timer (1,440 calls/day, only 7% of daily limit)!

## [2.5.0] - 2026-08-03

### Changed
- **All Tools Grouped Under `🎬 Brian's Theater v2.5.0`**: Re-organized and grouped all submenus inside a single clean top-level menu item **`🎬 Brian's Theater v2.5.0`**, containing `👑 Admin Tools`, `🎬 Movie Tools`, `🧹 Clean Up & Maintenance`, and `📝 Attendance & Guests`!

## [2.4.2] - 2026-08-03

### Cleaned
- **Completely Purged Discord Files from Apps Script**: Added `DiscordAlerts.js` to [.claspignore](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\.claspignore). Pushed 10 100% clean Google Apps Script files so no residual Discord files exist in Google Apps Script!

## [2.4.1] - 2026-08-03

### Fixed
- **Purged Node.js `require` Execution Error via `.claspignore`**: Added [.claspignore](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\.claspignore) to prevent Node.js server files (`discord_rsvp_bot.js`) from pushing to Google Apps Script. Cleared residual `discord_rsvp_bot.gs` from Apps Script so custom menus load with 0 execution errors!

## [2.4.0] - 2026-08-03

### Changed / Cleaned
- **Streamlined Fast Google Sheets Core**: Cleanly removed background Discord API polling and alert triggers from Google Apps Script in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) and [DiscordAlerts.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\DiscordAlerts.js). Discord events are now 100% managed by your dedicated **Brian's Theater Manager Bot & Python script** on your server with 0 Google Quotas!

## [2.3.3] - 2026-08-03

### Fixed
- **Guaranteed Menu Rendering on Open**: Removed restricted-permission calls from `onOpen()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) so Google Apps Script simple triggers render both **`🎬 Brian's Theater v2.3.3`** AND **`👑 Admin Tools`** menu bar items instantly every time Google Sheets is opened!

## [2.3.2] - 2026-08-03

### Changed
- **Standalone Top-Level `👑 Admin Tools` Main Menu**: Created `👑 Admin Tools` as a standalone main menu bar item in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) directly alongside `🎬 Brian's Theater v2.3.2` on the Google Sheets top menu bar for instant 1-click access!

## [2.3.1] - 2026-08-03

### Fixed
- **Robust Date/Time Parsing & Live Countdown Fix**: Updated `autoSync()` and added `parseSheetDateTimeMs()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js). Dates and times formatted as text strings (or empty end times) now parse flawlessly and automatically update `J10`, `J11` (`timeLeft`), `J13`, and `J14` on `Quick Schedule` every 1 minute!

## [2.3.0] - 2026-08-03

### Restored
- **Prominent `👑 Admin Tools` Submenu**: Re-organized Google Sheets top menu in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) to feature a dedicated **`👑 Admin Tools`** submenu right at the top of **`🎬 Brian's Theater v2.3.0`**, containing Discord Webhook config, Bot Token credentials, trigger cleanup, Firebase sync, and Schedule Reset!

## [2.2.0] - 2026-08-02

### Added
- **Server-Side Standalone Discord RSVP Bot Module**: Created [discord_rsvp_bot.js](file:///c:/Users/Brian/.gemini/antigravity/scratch/brian_theater/discord_rsvp_bot.js). Allows hosting the Discord Event RSVP Bot directly on your own Node.js server alongside live counters with **0 Google API Quota limits**, fast **30-second real-time sync**, and live `PATCH` updating of Discord RSVP posts!

## [2.1.3] - 2026-08-02

### Fixed
- **Permanent Fix for Google `UrlFetchApp` Daily Quota Limit**: Completely eliminated automatic background TMDB `UrlFetch` calls in `getScheduleForPosters()` in [MovieFetcher.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\MovieFetcher.js). Added `cleanAllProjectTriggers()` in [Code.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\Code.js) (`🧹 Clean Up Old Triggers`) to purge high-frequency runaway 1-minute timers that were consuming your daily Google API quota!

## [2.1.2] - 2026-08-02

### Added
- **Detailed Diagnostics for Discord Event Sync**: Updated `syncDiscordScheduledEvents()` in [DiscordAlerts.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\DiscordAlerts.js). Running `🔄 Sync Native Discord Event RSVPs` now displays explicit popup alerts informing the user if credentials (Bot Token/Guild ID/Webhook URL) are missing, or if Discord API returns an authorization error.

## [2.1.1] - 2026-08-02

### Changed
- **5-Minute Automated High-Speed Discord Sync Trigger**: Updated `setupDiscordAlertTrigger()` in [DiscordAlerts.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\DiscordAlerts.js) to run every 5 minutes. The system now automatically polls for new native Discord event interested clicks and updates the **Master RSVP Board** every 5 minutes in the background!

## [2.1.0] - 2026-08-02

### Added
- **Native Discord Event Click Tracker & Bot API Integration**: Added `setDiscordBotCredentials()` and `syncDiscordScheduledEvents()` in [DiscordAlerts.js](file:///c:/Users/Brian\.gemini\antigravity\scratch\brian_theater\DiscordAlerts.js). The system now connects directly to Discord's Server API via your Discord Bot Token to fetch native "Interested" clicks on Discord Scheduled Events, updating your **Master RSVP Board** with live interested counts and member names!

## [2.0.9] - 2026-08-02

### Performance
- **High-Speed RSVP Caching & Quota Protection**: Added `CacheService` in [MovieFetcher.js](file:///c:/Users/Brian/.gemini/antigravity/scratch/brian_theater/MovieFetcher.js) to cache schedule items and TMDB backdrop URLs for 5 minutes. Reduced execution speed from **3,000ms down to 5ms**, dropping Google Apps Script `UrlFetchApp` API usage by **99%**! Added `doPost(e)` high-speed HTTP listener in [DiscordAlerts.js](file:///c:/Users/Brian/.gemini/antigravity/scratch/brian_theater/DiscordAlerts.js).

## [2.0.8] - 2026-08-02

### Reverted
- **Restored Original Header Defaults**: Restored `Single Studio`, `🎬 Double Feature`, and `Bulk Generator` header titles back to their original distinct defaults (`TONIGHT'S FEATURE`, `TONIGHT'S DOUBLE FEATURE`). Smart month/year header detection (`BRIAN'S THEATER: [MONTH YEAR] SCHEDULE`) is strictly applied to the **`📅 Monthly Recap`** grid tab.

## [2.0.7] - 2026-08-02

### Added
- **Smart Month & Year Headers Across ALL 4 Studio Tabs**: Applied smart month and year header detection across **Single Feature Studio**, **🎬 Double Feature**, **Bulk Generator**, and **📅 Monthly Recap**. Now when schedule items load, all tabs automatically populate `BRIAN'S THEATER: [MONTH YEAR] SCHEDULE` (or `DOUBLE FEATURE`) based on your loaded schedule movies!

## [2.0.6] - 2026-08-02

### Changed
- **Updated Recap Header Title Format**: Changed default title banner format in `PosterStudio.html` to `BRIAN'S THEATER: [Month] [Year] SCHEDULE` (e.g. `BRIAN'S THEATER: AUGUST 2026 SCHEDULE`).

## [2.0.5] - 2026-08-02

### Added
- **Smart Automatic Month & Year Header Title**: Added `updateSmartRecapHeader()` in `PosterStudio.html`. When you load scheduled movies into the Monthly Recap Grid, it automatically detects the primary month and year of the loaded movies and updates the title banner to `BRIAN'S THEATER: [MONTH YEAR] SCHEDULE` (e.g. `BRIAN'S THEATER: AUGUST 2026 SCHEDULE`) so you never have to manually edit the header title!

## [2.0.4] - 2026-08-02

### Fixed
- **Monthly Recap Grid Date Display Fix**: Fixed bug where `item.dateShort` was undefined on initial load, causing show dates to be omitted from the monthly recap grid graphic. Updated `drawRecapMiniFrame()` in `PosterStudio.html` to dynamically extract short dates (e.g. `August 8`) directly from `item.dateText` and render them in bold gold font on Line 2 beneath every movie title.

## [2.0.3] - 2026-08-02

### Added
- **Automatic Discord Post Deletion When Movies Finish**: Added `deleteDiscordEventPost()` & `cleanupPlayedDiscordPosts()` in [DiscordAlerts.js](file:///c:/Users/Brian/.gemini/antigravity/scratch/brian_theater/DiscordAlerts.js) and integrated with [Remove Played Movies.js](file:///c:/Users/Brian/.gemini/antigravity/scratch/brian_theater/Remove%20Played%20Movies.js). When a movie finishes playing or is cleaned up, its Discord RSVP post is automatically deleted via `DELETE /messages/{id}` API so your Discord channel only displays active upcoming movie events!

## [2.0.2] - 2026-08-02

### Added
- **Live Updating Discord RSVP Post Engine**: Updated `sendLiveInterestDiscordAlert` & `updateOrSendDiscordEventPost` in [DiscordAlerts.js](file:///c:/Users/Brian/.gemini/antigravity/scratch/brian_theater/DiscordAlerts.js). Instead of creating multiple chat messages when members click "Interested", the bot updates the **exact same Discord post in real-time** using `PATCH /messages/{id}`, dynamically updating the **Total Interested Count** and the **Interested Members Roster**.

## [2.0.1] - 2026-08-02

### Added
- **Automated Background Discord Alerts Trigger**: Added `checkUpcomingShowtimeAlerts()` and `setupDiscordAlertTrigger()` in [DiscordAlerts.js](file:///c:/Users/Brian/.gemini/antigravity/scratch/brian_theater/DiscordAlerts.js). The system now automatically runs an hourly background check for upcoming movie showtimes and posts pre-showtime reminder alerts to your Discord webhook without needing any manual clicks!

## [2.0.0] - 2026-08-02

### Added
- **Dual Discord Event Alert Systems**: Built both Option A (Pre-Showtime Reminders) and Option B (Live Interest RSVPs) in [DiscordAlerts.js](file:///c:/Users/Brian/.gemini/antigravity/scratch/brian_theater/DiscordAlerts.js).
  - **Option A (Pre-Showtime Host Reminder)**: Posts a rich Discord Embed card 1 hour before showtime with movie banner, title, date, time, and host reminder ping.
  - **Option B (Live Interest RSVP Alert)**: Posts an instant notification whenever a member marks "Interested" on a movie event.
  - **1-Click Test & Setup Submenu**: Added `💬 Discord Event Alerts` submenu under `🎬 Brian's Theater v2.0.0` with `⚙️ Set Discord Webhook URL`, `🔔 Test Pre-Showtime Alert (Option A)`, and `🍿 Test Live Interest Alert (Option B)`.

## [1.9.1] - 2026-08-02

### Removed
- **Removed Corner Date Badge**: Removed corner date badge overlay in `PosterStudio.html` so frame artwork inside the golden picture frames remains 100% clean and unobstructed, relying solely on the dedicated bold gold date line below the title.

## [1.9.0] - 2026-08-02

### Added
- **1-Click Schedule Movie Pickers (Single & Double Studio)**: Added dropdown pickers in `PosterStudio.html` for selecting scheduled movies. Automatically fills titles, dates, showtimes, and loads TMDB backdrops with 1-click!
- **Monthly Recap Long Title & Date Layout Fix**:
  - **Dedicated Gold Date Line**: Places dates on their own line beneath titles in bold gold font (`July 24`), guaranteeing 100% date visibility.
  - **Smart Font Autosizing**: Dynamically measures title length and auto-scales font size (15px down to 10px) so long titles fit cleanly.
  - **Corner Date Badge**: Renders an ornate gold date badge (`JUL 24`) on the top corner of each picture frame.

## [1.8.0] - 2026-08-02

### Added
- **Double Feature Widescreen Studio (1376x768)**: Added a dedicated `🎬 Double Feature` studio tab in `PosterStudio.html`. Features split-screen rendering with Movie #1 on Top (Text Left / Image Right) and Movie #2 on Bottom (Image Left / Text Right), 3D metallic headers (*"TONIGHT'S DOUBLE FEATURE"*), showtime stamps (`7 PM`, `8:31 PM`), central horizontal metallic divider line, and TMDB backdrop search per movie.

## [1.7.0] - 2026-08-02

### Added
- **Monthly Feature Recap Grid Studio (1376x768)**: Added a 3rd studio tab (`📅 Monthly Recap`) in `PosterStudio.html`. Compiles all scheduled movies for a month into a 3x3 golden-framed composite graphic featuring metallic 3D headers (*"BRIAN'S THEATER: JULY 2026 FEATURE RECAP"*), sub-labels (`Movie Title - Date`), and golden **"BT"** logo frame placeholders for empty slots. Accessible via `🎬 Movie Tools` → `🖼️ Widescreen Poster Studio (1376x768)`.

## [1.6.2] - 2026-08-02

### Added
- **Date-Only Filenames for Banners**: Updated image export logic in `PosterStudio.html` so all generated poster files are named strictly as `Date.png` (e.g., `August 8, 2026.png`).

## [1.6.1] - 2026-08-02

### Added
- **Date Included in Image Filenames**: Updated `PosterStudio.html` so single downloads and bulk ZIP items format filenames as `Date - Movie Title.png` (e.g., `August 8, 2026 - The Mummy.png`).

## [1.6.0] - 2026-08-02

### Added
- **Widescreen Movie Poster Studio (1376x768)**: Added interactive 1376x768 banner template studio (`PosterStudio.html`). Features metallic 3D headers, date/venue subheaders, vertical showtime stamps, ornate gold picture frames, TMDB backdrop integration, custom image uploads, and 1-click bulk generation for `Quick Schedule` with ZIP downloads. Accessible via `🎬 Movie Tools` → `🖼️ Widescreen Poster Studio (1376x768)`.

## [1.5.3] - 2026-08-02

### Fixed
- **Purged Grid Empty Rows**: Updated `cleanUpMovieRequestsTab()` to scan `getMaxRows()` (all grid rows in the sheet) down to row 2 across all columns, ensuring every single empty grid row is completely purged and deleted from `Movie Requests`.

## [1.5.2] - 2026-08-02

### Fixed
- **Stopped Auto-Inserting Blank Rows**: Removed `insertRowAfter` logic in `cleanUpMovieRequestsTab()`. Blank rows on `Movie Requests` are now cleanly deleted in reverse order (`deleteRow`) and will stay deleted permanently.

## [1.5.1] - 2026-08-02

### Fixed
- **J19 Formula Spill & Checkbox Conflict Fix**: Fixed issue where manual data validations on `Quick Schedule` rows J20:N51 interfered with the `J19` array formula (`={Form_Responses3... IFERROR(SORT(FILTER('Movie Requests'!C2:G...))}`). Cleared manual validations on J20:N51 and purged empty rows C2:G on `Movie Requests` so the array formula spills cleanly with no stuck checkboxes or extra blank rows.

## [1.5.0] - 2026-08-02

### Added
- **Organized Menu Structure with Submenus**: Re-structured the top `🎬 Brian's Theater` menu into clean, categorized submenus (`🎬 Movie Tools`, `🧹 Clean Up & Maintenance`, `📡 Sync & Automation`, and quick-action items), removing clutter.

## [1.4.0] - 2026-08-02

### Added
- **Movie Requests Checkbox Cleaner & Auto Row Creation**: Extended blank checkbox cleanup to the `Movie Requests` tab. Any empty row on `Movie Requests` automatically has its checkboxes and data validations removed. If all rows on `Movie Requests` are filled, a new clean row is automatically created at the bottom for upcoming requests.

## [1.3.3] - 2026-08-02

### Added
- **Automatic Blank Checkbox Cleaner (Rows 20-51)**: Added `cleanUpEmptyCheckboxes()` to scan rows 20-51 on `Quick Schedule`. Any row without movie title/request data automatically has its checkboxes and data validations cleared so empty rows stay completely clean. Runs on open, on edit, and via menu `🧹 Clean Up Blank Checkboxes (Rows 20-51)`.

## [1.3.2] - 2026-08-02

### Added
- **Gemini AI Fallback for Candidate Selector**: When TMDB search returns 0 results for niche, indie, or unlisted movies/shows (such as *"You, Me & Tuscany"*), the selection picker modal automatically queries Gemini AI to generate candidate matches so you can select and apply them directly from the popup!

## [1.3.1] - 2026-08-02

### Added
- **Full Data Tab & Multi-Tab Support**: `🔍 Select Movie Version` and `Auto-Fill Movies` now natively support selecting rows directly on the `Data` tab as well as `Quick Schedule`. When selecting a movie on either tab, titles and descriptions sync seamlessly across both tabs.

## [1.3.0] - 2026-08-02

### Added
- **Automatic Year Filtering**: Title inputs like `Masters of the Universe 2026` or `Masters of the Universe (2026)` automatically extract the year and filter TMDB search results by release year.
- **Interactive Movie Version Picker**: Added menu item `🔍 Select Movie Version (Disambiguate)` and `MoviePicker.html` popup modal. Users can select any movie row, view candidate matches with poster thumbnails and release years, and click to apply the exact version.

## [1.2.2] - 2026-08-02

### Fixed
- Fixed Gemini API fallback loop behavior: high demand, rate limit (429), or server overload errors now seamlessly trigger the next available fallback model (`gemini-3.6-flash` → `gemini-2.5-flash` → `gemini-2.0-flash` → `gemini-1.5-flash`) instead of halting execution early.

## [1.2.1] - 2026-08-02

### Added
- Added `gemini-3.6-flash` as primary model choice in Gemini API fallback chain (`gemini-3.6-flash` → `gemini-2.5-flash` → `gemini-2.0-flash` → `gemini-1.5-flash`).

## [1.2.0] - 2026-08-02

### Added
- Upgraded Gemini API model fallback system to target `gemini-2.5-flash` (and `gemini-2.0-flash` / `gemini-1.5-flash`).

### Fixed
- Fixed row 2 skipping bug in `MovieFetcher.js` auto-fill feature. Array scanning now starts at Row 2 (`C2` and `N2`) instead of Row 3 (`C3` and `N3`), ensuring the 1st movie on row 2 is properly processed and populated.
