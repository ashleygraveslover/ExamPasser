# Changelog

All notable changes to ExamPasser are recorded here.

## [1.0.6.1] - 2026-12-06

### Changed

- Combined all five shortcuts in Controls. Each shortcut can be recorded or cleared individually, and one button resets the full set.
- Set `Z` for analysis, `X` for answer visibility, `C` and `V` for opacity, and `M` for self-uninstall.
- Analysis and self-uninstall use the shared extension shortcut handler. Self-uninstall requires the option to be enabled in Controls.

### Fixed

- Enabled shortcuts on already-open tabs and in embedded frames in Chrome and Opera.
- Added direct download links for each browser and clarified temporary Firefox installation in all three READMEs.

## [1.0.6] - 2026-12-05

### Added

- Promoted Winter Vibe Mode from a hidden easter egg to a permanent setting enabled by default (`winterVibe` in `chrome.storage.local`).
- Added a pill toggle switch for Winter Vibe Mode in the Controls section.
- Added frosted-ice glass styling (`backdrop-filter`, icy borders, and inner glow) across all panels and dropdown menus when Winter Vibe Mode is active.
- Added canvas-based snowfall with dynamic snowbank accumulation on top of all visible panels, cards, and dropdown menus, plus occasional snow sliding off menu edges.

## [1.0.5.1] - 2026-12-03

### Added

- Added editable Standard and Moodle instruction modes.
- Show `~` before uncertain answers and explain the marker in the in-extension guide.

### Fixed

- Restored the live answer opacity preview on the active tab.
- Smoothed the guide-panel collapse and adjusted the spacing between language flags and codes.

### Changed

- Show assigned shortcuts and open the browser's shortcut settings from the popup in Chrome and Opera.
- Removed the alternate analysis shortcut from all browser manifests.
- Included the Moodle instruction preset in all browser ZIP packages.

## [1.0.5] - 2026-12-02

### Added

- Added an in-extension guide explaining the `!` and `?` indicators and how an analysis request is handled.
- Added localized language flags that render consistently in Chrome and other Chromium browsers.
- Added animated, localized popup interactions and clarified the answer preview behavior.

### Fixed

- Improved browser-specific shortcut configuration and error handling across Chrome, Opera, Firefox, and Zen.
- Fixed the guide panel open and close transitions and several popup layout and animation issues.

### Documentation and packaging

- Updated the English, Ukrainian, and Russian READMEs with current installation, shortcut, and project-structure guidance.
- Browser ZIP packages now contain the extension files directly at the archive root.
- Release packages are built from the tagged commit and checked against the release version.
- The signed Firefox XPI will be attached after a matching Mozilla-signed package is provided.

## [Unreleased]

### Fixed

- Replaced the hard-coded “Zen does not support programmatic shortcut configuration” error with browser-specific, localized guidance. The message no longer names Zen when the popup runs in Chrome, Opera, or another Chromium browser.
- Firefox and Zen users now get the manual route (`about:addons` → gear menu → Manage Extension Shortcuts), the typed combination stays selected for copying, and it is placed on the clipboard when the browser allows it.
- Shortcut failures report a structured code instead of a raw API string, so rejected combinations, an unresponsive background service worker, and unsupported browsers each show their own message.
- Shortcut reads and writes no longer rely on the `chrome` global alone; both the popup and the background resolve `browser.commands`/`chrome.commands` defensively, and a synchronous API failure now becomes a normal error response instead of a closed message port.
- Shortcut inputs stay empty when a command has no assigned combination, so the localized placeholder example is shown instead of the “Not assigned” label being stored as if it were a shortcut.

### Documentation

- Corrected Releases links to the current repository.
- Added consistent project-structure documentation to all language versions of the README.
- Added a link to the changelog from the README files.
- Documented the browser manifests, extension entry points, icons, and Firefox package.
- Explained where shortcuts can be edited in Chromium browsers versus Firefox and Zen in every language version of the README.

### Scope

This changelog entry contains the shortcut configuration fix described above plus documentation updates. Capture behavior, permissions, manifests, Gemini API handling, self-uninstall behavior, and request accounting were not changed.
