# Contributing

Thanks for helping improve Instagram Followers Control Panel by Maslyon. Bug reports, ideas, translations and pull requests are all welcome.

## Ground rules

- Keep the project private by design: no servers, no analytics, no external scripts or fonts.
- Keep the permissions minimal (`storage`, `unlimitedStorage`, `https://www.instagram.com/*`).
- No build step and no minified code. The files in the repository are exactly what Chrome runs.
- Be kind. Treat other contributors with respect.

## Run it locally

1. Fork and clone the repository.
2. Open `chrome://extensions`, enable **Developer mode** and click **Load unpacked**.
3. Select the repository folder (the one containing `manifest.json`).
4. After editing code, press the reload button on the extension card and reload the Instagram tab.

## Project structure

| Path | Purpose |
|---|---|
| `manifest.json` | Extension manifest (Manifest V3) |
| `background/service-worker.js` | Storage (IndexedDB) and message handling |
| `content/panel.js`, `content/panel.css` | The floating panel on instagram.com |
| `lib/config.js` | Speed profiles, language list, shared settings |
| `lib/analytics.js` | Pure comparison and analysis functions |
| `lib/protocol.js` | Messaging wrapper |
| `lib/credit.js`, `lib/theme.css` | Shared credit component and design tokens |
| `lib/lang/*.js` | Translations (all languages except the English and Turkish strings kept in the scripts) |
| `popup/`, `options/` | Toolbar popup and settings page |

## Adding or fixing a translation

1. Open the file for your language in `lib/lang/` (or copy `fr.js` to add a new one).
2. Translate the strings in the `panel`, `popup` and `options` sections. Keep the `{placeholders}` unchanged.
3. For a new language, register it in the `LANGUAGES` list in `lib/config.js`, add its script to `manifest.json`, `popup/popup.html` and `options/options.html`, and add it to the language `<select>` in `options/options.html`.
4. Load the extension and check the panel, popup and settings page in that language.

Missing keys fall back to English.

## Pull requests

- Keep changes focused and describe what and why.
- Test the panel, popup and settings page in at least English.
- Do not include real usernames or personal data in code, screenshots or issues.
- By contributing you agree that your contribution is released under the MIT License of this project.

## Reporting bugs

Use the bug report template. Include your Chrome version, the extension version, what you expected and what happened. For security problems, follow [SECURITY.md](SECURITY.md) instead.
