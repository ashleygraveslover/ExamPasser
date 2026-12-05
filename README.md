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

Download the ZIP for your browser from the latest release. [Releases](https://github.com/ashleygraveslover/ExamPasser/releases)

- Chrome [ExamPasser-chrome.zip](https://github.com/ashleygraveslover/ExamPasser/releases/latest/download/ExamPasser-chrome.zip)
- Opera GX [ExamPasser-opera.zip](https://github.com/ashleygraveslover/ExamPasser/releases/latest/download/ExamPasser-opera.zip)

For Chrome or Opera, extract the downloaded ZIP, open the browser's extensions page, enable **Developer mode**, and choose **Load unpacked**. Select the extracted folder (the one containing `manifest.json`). Pin ExamPasser to the toolbar if you want quick access.

To load a development copy from this repository:

1. Download or clone this repository.
2. In the downloaded or cloned folder, copy the manifest for your browser to `manifest.json`. [Chrome manifest](manifest.chrome.json) · [Opera manifest](manifest.opera.json)
3. Open `chrome://extensions` in Chrome or `opera://extensions` in Opera GX.
4. Enable **Developer mode**.
5. Click **Load unpacked** and select the prepared folder.
6. Pin ExamPasser to the browser toolbar.

Keep the selected folder in place because the browser loads the extension directly from it.

## Install on Firefox or Zen Browser

1. Download the current Firefox package. [ExamPasser-firefox.zip](https://github.com/ashleygraveslover/ExamPasser/releases/latest/download/ExamPasser-firefox.zip)
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…** and select the ZIP. The add-on stays loaded until the browser restarts.

For permanent installation of version `1.0.5.1`, download the Mozilla-signed XPI and select it from the gear menu in `about:addons` under **Install Add-on From File**. [FireFox_signed.xpi for v1.0.5.1](https://github.com/ashleygraveslover/ExamPasser/releases/download/v1.0.5.1/FireFox_signed.xpi)

## Controls

| Action | Default shortcut |
| --- | --- |
| Run analysis | `Z` |
| Hide / show answers | `X` |
| More transparent | `C` |
| Less transparent | `V` |
| Uninstall | `M` |

In **Controls**, click a shortcut field and press the new combination to save it. Use **×** to clear that field or **Reset to defaults** to reset all five shortcuts. Shortcuts work while a supported tab or the extension popup has focus. The uninstall shortcut requires **Enable self-uninstall**.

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
- `hotkeys.js` — shortcut defaults, storage, and keyboard handling shared by the popup and content script.
- `popup.html` — settings UI.
- `popup.js` — settings logic, localization, and persistence.
- `icon.svg` — extension icon.

## Privacy

Screenshots are sent to the Google Gemini API only when an analysis is started. ExamPasser has no own server. The API key, language, work mode, and other settings are stored in the browser's local storage.

## License

ExamPasser is distributed under the [ExamPasser Personal Use License](LICENSE.md).

Personal, non-commercial use of the unmodified extension is allowed. Copying, modifying, redistributing, selling, or publishing the extension requires prior written permission from the copyright holder.
