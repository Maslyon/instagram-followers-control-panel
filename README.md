<div align="center">

# Instagram Followers Control Panel by Maslyon

**English** · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [中文](README.zh.md) · [Русский](README.ru.md)

![License: MIT](https://img.shields.io/badge/license-MIT-e1306c) ![Version](https://img.shields.io/badge/version-2.0.0-8a3ab9) ![Chrome extension](https://img.shields.io/badge/Chrome-Manifest%20V3-f9a03f) ![Languages](https://img.shields.io/badge/languages-7-1f883d) ![No tracking](https://img.shields.io/badge/tracking-none-555)

</div>

Free, open source Chrome extension to see **who doesn't follow you back on Instagram**, track **who unfollowed you**, find your fans and unfollow safely, all without sharing your data with anyone.

<p align="center"><a href="https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip"><b>⬇ Click here to download the extension (ZIP)</b></a></p>

<p align="center"><img src="docs/images/panel-overview.png" alt="Instagram Followers Control Panel by Maslyon" width="380"></p>

<sub>Screenshots use fictional demo accounts (`sample_user_001`, ...). No real Instagram account is shown.</sub>

## At a glance

- **Not following back**: accounts you follow that do not follow you back, with search, filters and one-click copy
- **Who unfollowed you**: compares each scan with the previous one and lists lost followers, new followers and vanished accounts
- **Other accounts**: type a username to analyse another account, save its scans separately and see what changed next time
- **Safe unfollow**: removes accounts one by one with random pauses and stops on its own if Instagram pushes back
- **Private by design**: everything stays in your browser, no server, no tracking, no ads
- **7 languages**: English, Türkçe, Deutsch, Français, Español, 中文, Русский
- **Open source (MIT)**: no build step, no minified code, read every line

## What's new in 2.0

- **Analyse other accounts**: type a username or paste a profile link to see who does not follow that account back, its fans and its changes
- **Separate history for every account**: each account keeps its own scans, so the next scan shows new and lost followers
- **New home screen**: your account and the other accounts you scanned, with their latest numbers, in one place
- **Complete lists**: following lists with more than one page no longer miss accounts. If a list cannot be read completely, nothing is saved and the panel tells you
- **Clear messages** for accounts that do not exist, are private or are too large to scan
- **Safer**: unfollow is only available for your own account
- **Export and delete all data** now cover every account

**Updating from 1.x:** your saved scans are kept if you replace the files in the same folder and reload the extension. Following lists saved before 1.0.3 may be incomplete, so the first comparison can show accounts as newly followed by mistake.

Full list: [CHANGELOG](CHANGELOG.md)

## Installation (step by step)

The extension is installed from a folder (no Chrome Web Store account needed). It takes about one minute.

### 1. Download the code

[**Click here to download the ZIP**](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip). You can also open the repository page, click **Code**, then **Download ZIP**. Unzip it to a place you will keep, for example your Documents folder.

<p align="center"><img src="docs/images/install-step1.png" alt="Step 1: download the ZIP from GitHub" width="760"></p>

### 2. Open Chrome extensions and turn on Developer mode

Type `chrome://extensions` in the address bar and press Enter. Switch **Developer mode** on (top right).

<p align="center"><img src="docs/images/install-step2.png" alt="Step 2: enable Developer mode on chrome://extensions" width="760"></p>

### 3. Load the extension folder

Click **Load unpacked** and choose the unzipped folder, the one that contains `manifest.json`. The extension card appears in the list.

<p align="center"><img src="docs/images/install-step3.png" alt="Step 3: click Load unpacked" width="760"></p>

### 4. Pin it and open the panel on Instagram

Open instagram.com and sign in. Click the puzzle icon, pin the extension, click it and press **Open panel**. Press **Scan now** for your first scan.

<p align="center"><img src="docs/images/install-step4.png" alt="Step 4: pin the extension and open the panel" width="760"></p>

Do not delete or move the folder after installing: Chrome runs the extension from there. Other Chromium browsers (Edge, Brave, Opera) should work the same way, but only Chrome has been tested.

### Updating and uninstalling

To update, [download the new ZIP](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip), replace the old folder's contents and press the reload button on the extension card in `chrome://extensions`. To uninstall, press **Remove** on that card. Removing it also deletes the saved scan records.

## Features

### Start a scan

The home screen shows your own account and the other accounts you scanned. Press **Scan now** for your first scan, or **Scan** on a card later. The following and follower lists are read and compared. Nothing changes on your account while it scans.

<p align="center"><img src="docs/images/panel-welcome.png" alt="Home screen with a username field, your own account and other scanned accounts" width="340"></p>

### Look at another account

Type a username and press **Scan**. The account is added to **Other accounts**, and its scans are saved separately. Scan it again on another day to see new and lost followers. You can scan public accounts and private accounts you follow.

<p align="center"><img src="docs/images/panel-account.png" alt="Overview of another account with its own counts, chart and changes" width="340"></p>

### Overview

Follower, following and mutual counts, a timeline chart and the numbers that matter at a glance.

<p align="center"><img src="docs/images/panel-overview.png" alt="Overview tab with follower, following and mutual counts and a timeline chart" width="340"></p>

### Not following back

Search, filter by verified, private or no profile picture, **Hide** accounts you do not care about, **Copy** usernames, or select accounts to unfollow. The **Fans** tab shows the opposite list: accounts that follow you but you do not follow.

<p align="center"><img src="docs/images/panel-nonfollowers.png" alt="List of accounts that do not follow back, with search and filters" width="340"></p>

### Safe unfollow

Select accounts and press **Unfollow**. Accounts are processed one at a time with short random pauses. If Instagram reports a rate limit or a security check, the run stops automatically and tells you why.

<p align="center"><img src="docs/images/panel-unfollow.png" alt="Confirmation dialog before unfollowing selected accounts" width="340"></p>

### Changes between scans

See who unfollowed you, your new followers, accounts that vanished from your following list and accounts you newly followed. Accounts that can no longer be found are tagged, since they may be deactivated, deleted or may have blocked you.

<p align="center"><img src="docs/images/panel-changes.png" alt="Changes tab: unfollowed you, new followers, gone from following, newly followed" width="340"></p>

### History

Every scan is saved with its date. The chart and table show how your numbers move over time.

<p align="center"><img src="docs/images/panel-history.png" alt="History tab with a chart and a table of every scan" width="340"></p>

### Toolbar popup

A quick summary from the toolbar, plus a one-click button to open the panel.

<p align="center"><img src="docs/images/popup.png" alt="Toolbar popup with the latest numbers and an Open panel button" width="260"></p>

### Speed profiles and settings

Pick **Safe**, **Balanced** (default) or **Fast**. Advanced timings can be tuned one by one.

<p align="center"><img src="docs/images/panel-settings.png" alt="Speed settings dialog with Safe, Balanced and Fast profiles" width="340"></p>

### 7 languages

Switch language from the panel header or from the settings page. English is the default.

<p align="center"><img src="docs/images/panel-language.png" alt="Language picker with seven languages" width="340"></p>

### Settings page

Export your scan history as JSON, import it on another computer, delete single scans or delete everything.

<p align="center"><img src="docs/images/settings-page.png" alt="Settings page: speed, language, history, export and import, privacy" width="560"></p>

### Speed profiles

| Profile | Scan delay | Unfollow delay | Pause | Per-run limit |
|---|---|---|---|---|
| Safe | 0.6-1.2 s | 6-10 s | 90 s every 8 actions | 60 |
| **Balanced** (default) | 0.4-0.9 s | 4-8 s | 60 s every 10 actions | 100 |
| Fast | 0.25-0.5 s | 2.5-5 s | 45 s every 15 actions | 150 |

Faster profiles raise the chance that Instagram temporarily limits your account.

## Privacy and security

- No server: the extension has none
- All records stay on your device, in Chrome's extension storage
- No analytics, tracking or advertising code; nothing is uploaded
- The only network requests go to `instagram.com`, using the session you already have open
- Your password is never asked for, read or stored
- Requested permissions are only `storage`, `unlimitedStorage` and `https://www.instagram.com/*`
- No minified or obfuscated code, nothing is loaded from outside, no build step

## FAQ

<details>
<summary><b>Is it safe? Can my account get banned?</b></summary>

The extension only talks to instagram.com with your own open session and spaces its requests out. Still, Instagram can limit accounts that do many actions quickly, so keep the **Balanced** or **Safe** profile and avoid unfollowing hundreds of accounts in a day. No tool can promise zero risk.

</details>

<details>
<summary><b>Does it need my password?</b></summary>

No. It never asks for, reads or stores your password. It works inside the Instagram tab where you are already signed in.

</details>

<details>
<summary><b>Where is my data stored?</b></summary>

Only in your browser's extension storage on your device. Nothing is sent to any server. You can export or delete it in Settings.

</details>

<details>
<summary><b>Is it free? Is it open source?</b></summary>

Yes. It is free and open source under the MIT license.

</details>

<details>
<summary><b>Why is it not on the Chrome Web Store?</b></summary>

It is installed from the source folder so you can read exactly what runs. A Web Store release is on the roadmap.

</details>

<details>
<summary><b>Why is "Changes" empty after my first scan?</b></summary>

Changes compare a scan with the previous one, so you need at least two scans. Scan again later and the lists fill in.

</details>

<details>
<summary><b>What does "Not found" mean on an account?</b></summary>

Instagram no longer returns that profile. The account may be deactivated, deleted or may have blocked you. Instagram does not let anyone tell these apart.

</details>

<details>
<summary><b>Does it work with private accounts?</b></summary>

Yes. Private accounts you follow appear with a Private tag. To scan a private account itself you must follow it; otherwise Instagram returns an empty list and nothing is saved. Very large accounts cannot be scanned either, because Instagram only shows a small part of their list.

</details>

<details>
<summary><b>How long does a scan take?</b></summary>

It depends on how many accounts you follow and on the speed profile. Large accounts can take a few minutes because requests are spaced out on purpose.

</details>

<details>
<summary><b>Can I use it on mobile?</b></summary>

No. It is a desktop Chrome extension.

</details>

<details>
<summary><b>Does it work on Edge, Brave or Firefox?</b></summary>

Chromium browsers (Edge, Brave, Opera) should work but are untested. Firefox is not supported yet.

</details>

<details>
<summary><b>Is it affiliated with Instagram or Meta?</b></summary>

No. It is an independent project.

</details>

<details>
<summary><b>How can I add or fix a translation?</b></summary>

Translations live in `lib/lang/`. Copy an existing file, translate the strings and open a pull request. See CONTRIBUTING.md.

</details>

## Troubleshooting

- **The panel does not open**: Reload the Instagram tab (F5) after installing or updating the extension, then click **Open panel** again.
- **Unfollow does nothing or stops**: Instagram may have rate-limited the session. Wait some time, switch to the **Safe** profile and try again with fewer accounts. If it keeps failing, open an issue: Instagram changes its web API from time to time.
- **A scan returns nothing or looks too small**: The scan is not saved in that case, so your history stays intact. Reload instagram.com, check you are signed in and scan again.
- **Numbers look wrong for large accounts**: Scan again later; if Instagram throttled the first attempt, the incomplete result is discarded.

## Roadmap ideas

- Publish on the Chrome Web Store
- Firefox version
- CSV export of the full history
- A "never unfollow" protected list
- Light theme
- Automated tests and CI
- More languages (pull requests welcome)

## Contributing

Contributions are welcome: bug reports, ideas, translations and pull requests. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Please report security issues privately as described in [SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Ibrahim Gökberk Demir (Maslyon). You may use, copy, modify and distribute this software as long as the copyright notice and license text are kept. The software is provided as is, without warranty.

## Disclaimer

This project is not affiliated with Instagram or Meta. It is meant for viewing, in your own browser, your own account and follower lists that Instagram already shows you. Respect other people's privacy. You use it at your own responsibility and must follow Instagram's terms.

---

**Developed by Maslyon** · [GitHub](https://github.com/Maslyon) · [LinkedIn](https://www.linkedin.com/in/ibrahim-g%C3%B6kberk-demir) · [Instagram](https://www.instagram.com/ibo.boi/)

If this helps you, a star on the repository is the best thank-you.

<sub>instagram followers, who unfollowed me instagram, instagram non followers, unfollow checker, follower tracker, chrome extension, open source, privacy</sub>
