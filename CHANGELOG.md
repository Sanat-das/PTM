# Changelog

All notable changes to Play Torrent Media (PTM) are documented here. Dates are ISO (YYYY-MM-DD).

## [Unreleased]

### Added
- Player keyboard shortcuts: `←`/`→` seek 10 seconds (also resumes from the
  end of a stalled stream).

### Fixed
- **HLS playback no longer stops partway through large torrents.** The 8 MB
  browser range cap was also applied to ffmpeg's source read, so ffmpeg saw a
  truncated file, produced only a few seconds of segments and ended the
  playlist early (e.g. "Fall 2 Deadpoint 10bits" froze at 0:23). The internal
  transcode source now streams to EOF with a much longer idle timeout.
- **Large MKVs no longer sit at "Buffering from torrent…" forever.** ffmpeg
  can take ~10s to probe a torrent and publish the first HLS playlist, but
  hls.js retries a failed manifest only once. The server now holds the first
  manifest request until the playlist (and fMP4 init segment) exist, and
  concurrent retries share one transcoder instead of spawning and killing
  competing ffmpeg processes. H.265/10-bit transcodes now use a faster preset,
  2-second segments and forced keyframes, so the first frame appears in ~3s
  rather than ~10s; the status reads "Preparing video…" until then.
- Playback no longer gets stuck on the buffering spinner: it clears as soon as
  the video fires `playing` (which can happen without a `canplay` event after a
  stall), and a stream with no forward progress for 20 seconds now shows an
  actionable retry message even when the status still reads "Playing".
- Byte-range reads for browser playback that go silent are closed after 15
  seconds, so the player receives a failure it can retry instead of buffering
  forever.
- "Retry with transcoding" now restarts the whole stream through the normal
  path, keeping the resume position and consistent status.

## [0.3.0] - 2026-11-23

### Added
- **Browse** view: query-free browsing by category (Movies, WEB Movies, BluRay, TV, HD TV,
  Anime, Music, Games, Books, Apps), with the existing quality filters applied on top.
- **Discover** view: TMDB recommendations by kind, genre, year, minimum rating and sort, a
  "Surprise me" shuffle, and one-click torrent search from each card. Titles load 20 at a
  time with a **Show more** button.

### Fixed
- Browse requests to apibay now use the `*` wildcard — an empty query returned no rows.
- Replaced the empty HD Movies category (`cat=210`) with WEB Movies (`cat=209`).
- Submitting a search from Browse or Discover now switches to the Search view and clears the
  category theme Browse injects, so the query runs and its results are shown instead of being
  ignored or filtered away.

### Changed
- Movie-genre chips no longer appear under Browse; genre browsing lives in the Discover tab.
- Playback of non-browser containers now stream-copies H.264/AAC into fMP4 HLS
  instead of re-encoding with libx264. Only unsupported codecs take the
  transcode fallback, so large files start much sooner.
- Open-ended HTTP byte ranges are capped to 8 MB, so the browser no longer
  holds a whole multi-GB file stream open to fill its buffer.
- hls.js preloads less before the first frame.

### Removed
- The qBittorrent engine, its settings/UI switch and the "wait for the whole
  torrent before playback" path. The built-in WebTorrent engine is now the
  only download engine.

## [0.2.2] - 2026-11-18

### Added
- Auto-updater wired in (inert until a `publish` feed is set in `electron-builder.yml`).
- Startup resume now retries error items in addition to interrupted and paused ones.
- Settings footer shows the app version.
- Library panel shows a "Stalled" badge for downloads with no peers and no traffic.
- CHANGELOG.md (this file).

### Changed
- `scan()` and folder walking are fully async — no more UI freezes on large download folders.
- Release-folder "Sample" subdirectories are no longer auto-imported as separate movies.
- Store subscriptions use individual selectors — no more re-render storms per keystroke.
- Tests now cover `net/http` and all five index providers (108 tests total).

## [0.2.1] - 2026-11-18

### Added
- Incomplete downloads auto-resume on launch; paused ones re-pause after re-adding.

### Fixed
- "Delete files" on a library item now removes the release folder and its contents
  (never the download root, never a folder containing another tracked item's files).
- Files go to the system Recycle Bin instead of being permanently unlinked.
- Paused downloads in the library are labelled "Paused" (was "Stopped").
- Player header and window title show the actual media title.
- Settings footer and Library buttons got busy states; several a11y gaps closed
  (focus trap in dialogs, global focus-visible ring, accessible field names).

## [0.2.0] - 2026-11-18

### Added
- **Downloads library**: finished torrents and disk imports are tracked in a
  local store, can be played directly from disk, scanned via the Import button,
  paused/resumed, and deleted from the library.
- "Pause video playback while minimized" (Settings → Behaviour).
- Stream starts from qBittorrent/incomplete files with resume-from-position;
  audio track switching; external subtitles surfaced in the player.
- Diagnostics panel; proxy support for indexes and the torrent engine;
  per-provider health dots.

### Fixed (security and correctness audit)
- Torrent-controlled file paths are clamped to the download root everywhere.
- IPC inputs are validated at the boundary.
- qBittorrent engine: refresh no longer freezes on a failing sub-request,
  hash discovery for URL-added torrents, sane API timeouts.
- Built-in engine recovers after init failure; watchdog cleared on metadata.
- HLS hardening: app-origin CORS, loopback Host check, segment whitelist,
  generic 502 body, old transcode survives a failed replacement spawn.
- UI/UX pass across all panels (focus, feedback, terminology, contrast).

## [0.1.0] - Initial release

Search across public indexes, filter by theme and quality, YouTube trailers,
and in-app playback of streamed torrents (built-in engine or qBittorrent).
