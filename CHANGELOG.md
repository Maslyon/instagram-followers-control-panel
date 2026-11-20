# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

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
