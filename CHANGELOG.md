# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [2.0.0] - 2026-12-23

### Added
- Analyse other accounts: type a username or paste a profile link. Each account keeps its own scans, so the next scan shows its lost and new followers.
- A home screen with your own account, the other accounts you scanned, their latest numbers and the change since the scan before.
- Remove an account from the list together with its saved scans.
- Clear messages when an account does not exist, is private and not followed by you, or is so large that Instagram only shows part of its list. Nothing is saved in these cases.

### Changed
- Unfollow, selection and hiding are only available for your own account.
- The toolbar popup always shows your own account. The settings page groups your accounts and other accounts.
- Exporting now covers every account, and "Delete all data" deletes every account. Before, both only covered the account selected on the settings page.
- Your username is read from the open Instagram page instead of an extra request that Instagram often refused.

### Fixed
- The minimized panel showed the wrong number of non-followers for saved scans.
- Collapsed sections on the Changes tab could be cut off when one section was open.

## [1.0.3] - 2026-12-23

### Fixed
- Following lists larger than one page came back incomplete. Instagram reorders the list between page requests, so some accounts are returned twice and others not at all. On a profile following 276 accounts, one pass returned 276 rows but only 251 different accounts. The scan now asks for 200 accounts per page instead of 50 and repeats the pass, merging the results, until it holds as many different accounts as Instagram returned rows.
- An incomplete list is now detected from the list itself. The check added in 1.0.1 relied on a profile endpoint that can answer `429`, which silently switched the check off.

### Changed
- If the list is still incomplete after 20 passes, even by one account, nothing is saved and the panel shows both numbers.

### Correction
- The 1.0.1 notes below blame a pagination cursor that skips ahead of the rows returned. Measurements on real accounts showed that this was not the cause, and that workaround has been removed.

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
