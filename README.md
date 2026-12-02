# ExamPasser

> A minimalist cross-browser extension for analyzing the visible area of your screen with the Gemini API.

ExamPasser captures the current tab manually or on a schedule, sends the screenshot to Gemini, and displays a compact answer in the bottom-right corner of the page.

**Languages:** [English](README.md) · [Українська](README.uk.md) · [Русский](README.ru.md)

## Features

- Manifest V3.
- Supports Chrome, Opera/Opera GX, Firefox, and Zen Browser.
- Visible-area screenshot analysis.
- Manual hotkey mode.
- Automatic capture mode with an interval starting at 20 seconds.
- Compact overlay isolated with a closed Shadow DOM.
- Ukrainian, Russian, and English interface.
- Fast `gemini-3.5-flash-lite` model.
- Adjustable answer opacity.
- API key and settings stored locally in the browser.

## Get a Gemini API key

1. Open [Google AI Studio](https://aistudio.google.com/apikey).
2. Sign in with your Google account.
3. Click **Create API key**.
4. Copy the key and paste it into ExamPasser.
5. Settings are saved automatically.

Never publish or share your API key. Each user should use their own key.

## Install on Chrome or Opera GX

For a ready-made package, open the [Releases](https://github.com/ashleygraveslover/ExamPasser/releases) page and download:

- `ExamPasser-chrome.zip` for Chrome;
- `ExamPasser-opera.zip` for Opera GX.

For Chrome or Opera, extract the downloaded ZIP, open the browser's extensions page, enable **Developer mode**, and choose **Load unpacked**. Select the extracted folder (the one containing `manifest.json`). Pin ExamPasser to the toolbar if you want quick access.

To load a development copy from this repository:

1. Download or clone this repository.
2. Copy `manifest.chrome.json` to a new folder as `manifest.json` for Chrome, or copy `manifest.opera.json` as `manifest.json` for Opera GX.
3. Open `chrome://extensions` in Chrome or `opera://extensions` in Opera GX.
4. Enable **Developer mode**.
5. Click **Load unpacked** and select the prepared folder.
6. Pin ExamPasser to the browser toolbar.

Keep the selected folder in place because the browser loads the extension directly from it.

## Install on Firefox or Zen Browser

For a ready-made package, download `FireFox_signed.xpi` from the [Releases](https://github.com/ashleygraveslover/ExamPasser/releases) page when the matching signed package is available. The XPI is signed by Mozilla and installs directly in Firefox or Zen Browser. `ExamPasser-firefox.zip` contains the extension files at the archive root for temporary installation or development.
1. Open `about:addons`.
2. Select the gear menu → **Install Add-on From File**.
3. Choose the matching `FireFox_signed.xpi` from Releases when available.

## Controls

Default shortcuts vary by browser:

| Browser | Analyze | Alternative analyze | Uninstall |
| --- | --- | --- | --- |
| Chrome | `Alt+X` | `Alt+Shift+Q` | `Alt+M` |
| Opera / Opera GX | `Alt+Q` | `Alt+Shift+Q` | `Alt+Shift+K` |
| Firefox / Zen | `Alt+Q` | `Alt+Shift+Q` | `Alt+Shift+K` |

Shortcuts can conflict with browser or website shortcuts. In Chrome and Opera, change them on the browser's extension-shortcuts page; in Firefox and Zen, open `about:addons` → gear menu → **Manage Extension Shortcuts**. Chrome and Opera also provide shortcut controls in the ExamPasser popup.

- Manual mode starts an analysis with a hotkey.
- Automatic mode starts analyses at the selected interval.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the project history.

## Project structure

- `manifest.chrome.json` — Chrome manifest.
- `manifest.opera.json` — Opera manifest.
- `manifest.firefox.json` — Firefox/Zen Browser manifest.
- `background.js` — background logic, screenshots, scheduling, and Gemini requests.
- `content.js` — isolated answer overlay.
- `popup.html` — settings UI.
- `popup.js` — settings logic, localization, and persistence.
- `icon.svg` — extension icon.

## Privacy

Screenshots are sent to the Google Gemini API only when an analysis is started. ExamPasser has no own server. The API key, language, work mode, and other settings are stored in the browser's local storage.

## License

ExamPasser is distributed under the [ExamPasser Personal Use License](LICENSE.md).

Personal, non-commercial use of the unmodified extension is allowed. Copying, modifying, redistributing, selling, or publishing the extension requires prior written permission from the copyright holder.
