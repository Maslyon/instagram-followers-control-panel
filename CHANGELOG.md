# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [1.0.2] - 2026-12-19

### Fixed
- 1.0.1 could leave a scan sitting at zero accounts for several minutes before it started. The profile counts added in 1.0.1 were requested through the retrying fetch helper, and `/api/v1/users/{id}/info/` is rate limited independently of the friendship endpoints. A `429` with a long `Retry-After` therefore produced one cooldown per retry before any list request was sent. The counts are now read with a plain request that is never retried, so a rate-limited or rejected counts probe degrades to an unknown total immediately and the scan proceeds.
- The verification sweep added in 1.0.1 ran on any shortfall, including the one or two accounts that are normally unreachable because they are deactivated. Each sweep re-walked the whole list, so a healthy scan could cost several times the requests it needed and trip the rate limiter. A sweep now runs only when the shortfall is large enough to report, and the passes share a request budget.
- Removed the `search_surface` query parameter introduced in 1.0.1. It matched the web client but was not needed for the fix, and it widened the request surface without a measured benefit.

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
