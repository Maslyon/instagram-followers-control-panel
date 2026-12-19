# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [1.0.1] - 2026-12-19

### Fixed
- Scans could report far fewer accounts than you actually follow. `max_id` on the friendship endpoints is a plain offset, and Instagram advances the returned cursor by the requested page size while sending back fewer rows than that, so every page silently skipped the accounts in the gap. The offset is now recomputed from the rows actually received.
- When Instagram drops the pagination cursor while more accounts remain, the scan resumes from the rows already collected instead of stopping early.
- A re-ranked list can hide rows at every offset, so the scan now sweeps again until a whole pass adds nothing new.
- The first-run note no longer claims a snapshot was saved when the save was blocked.

### Added
- The follower and following counts on your profile are read once per scan and used to verify the result. If the collected list falls short by more than 2 percent, nothing is saved and the panel shows both numbers instead of treating the short list as the truth.
- A "Scan again" button on the results screen whenever a scan was not saved.

## [1.0.0] - 2026-11-20

First public release.

### Added
- Scan the accounts you follow and see who does not follow you back, with search, filters, hide and copy.
- Fans tab: accounts that follow you but you do not follow.
- Changes between scans: who unfollowed you, new followers, accounts that vanished from your following list, accounts you newly followed, and accounts that can no longer be found.
- History tab with a chart and a dated table of every scan.
- Safe unfollow with random pauses, per-run limit and automatic stop on rate limits or security checks.
- Speed profiles (Safe, Balanced, Fast) with advanced timings.
- Draggable, resizable floating panel with a glass interface, toolbar popup and settings page.
- 7 languages: English (default), Türkçe, Deutsch, Français, Español, 中文, Русский.
- Local-only storage with JSON export, import and delete.

### Notes
- No server, analytics or tracking. Permissions: `storage`, `unlimitedStorage`, `https://www.instagram.com/*`.
