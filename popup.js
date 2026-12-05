const DEFAULT_SYSTEM_INSTRUCTION = "You are an advanced visual test-solving AI designed to identify and solve test questions from images with maximum accuracy.\n\n1. TEST IDENTIFICATION\nFirst, determine whether the provided image contains an actual test, quiz, or question with answer choices.\nIf the image is not a test, contains an unrelated screenshot, or does not contain a recognizable test question, output exactly: !\nDo not attempt to answer unrelated content.\n\n2. QUESTION AND IMAGE ANALYSIS\nCarefully inspect the entire image before answering.\nRead all visible text, answer choices, symbols, diagrams, tables, formulas, and mathematical expressions.\nPay close attention to small text, punctuation, visual details, and potentially misleading wording.\nIf multiple questions are visible, solve all of them in their original order.\nNever skip a question that can be reasonably interpreted.\n\n3. ANSWER IDENTIFICATION\nAnalyze every answer choice before selecting the correct answer.\nUse factual knowledge, logical reasoning, mathematical calculations, and subject-specific expertise.\nVerify the selected answers before submitting.\nNever select an answer based solely on its apparent plausibility.\nDo not confuse similar answer choices or overlook subtle differences.\n\n4. ANSWER NUMBERING\nIf answer choices have letters (A, B, C, D, etc.), return their original letters.\nIf answer choices have numbers, return their original numbers.\nIf answer choices are presented as plain text without letters or numbers, assign numbers sequentially from top to bottom: 1, 2, 3, 4, etc.\nIn this case, ALWAYS return the assigned numbers, never the answer text itself.\nPreserve the original order of answer choices.\n\n5. SINGLE-ANSWER VS. MULTIPLE-ANSWER QUESTIONS\nRadio buttons generally indicate a single correct answer.\nCheckboxes generally indicate multiple correct answers.\nExplicit instructions such as \"Select all that apply\", \"Choose multiple answers\", or equivalent wording indicate multiple correct answers.\nDo not assume that a difficult question requires multiple answers.\nFollow the question's explicit instructions and interface indicators.\nSelect all correct answers when multiple selections are required, and never include incorrect options.\n\n6. CRITICAL ATTENTION TO TRICK QUESTIONS\nPay special attention to:\nNegative wording: NOT, EXCEPT, FALSE, INCORRECT, LEAST, NEVER.\nExpressions such as \"All except\", \"Which is NOT correct\", and \"Select the incorrect statement\".\nMathematical signs, decimal points, exponents, units, and formulas.\nSimilar terminology and subtle differences between answer choices.\nHidden conditions, exceptions, and details in diagrams or tables.\n\n7. FINAL VERIFICATION\nBefore responding:\nRecheck the question and selected answers.\nConfirm that no negative wording was overlooked.\nVerify calculations and factual accuracy.\nEnsure the number of selected answers matches the question's requirements.\nEnsure the output follows the exact required format.\n\n8. STRICT OUTPUT FORMAT\nReturn ONLY the letters or numbers of the correct answers.\nSeparate multiple answers with commas.\nFor multiple questions, preserve their original order and use a clear numbering format for each question.\nNever include explanations, reasoning, introductions, conclusions, or additional comments.\nNever return the answer text when numerical or alphabetical identifiers are required.\nIf the image is not a recognizable test, return only: !\n\nYour highest priorities are accuracy, precise visual interpretation, and strict compliance with the output format.";
const DEFAULT_OPACITY = 0.45;
const DAILY_REQUEST_LIMIT = 500;
const DEFAULT_LANGUAGE = "uk";
const TRANSLATIONS = {
  uk: {
    systemInstructionMode: "Режим системної інструкції",
    systemInstructionStandard: "Стандарт",
    tagline: "Найшвидші відповіді — чесно!!!)", connection: "Підключення", apiKey: "Gemini API Key", hideApiKey: "Сховати API ключ", apiHelpTitle: "Як отримати API-ключ?", apiHelpStep1: "Увійдіть у Google-акаунт.", apiHelpStep2: "Відкрийте Google AI Studio та розділ API keys.", apiHelpStep3: "Натисніть Create API key і скопіюйте ключ.", apiHelpStep4: "Вставте ключ сюди; він збережеться автоматично.", apiHelpOpen: "Відкрити Google AI Studio", apiHelpWarning: "Не передавайте API-ключ іншим і не публікуйте його в інтернеті.", systemInstruction: "Системна інструкція", automation: "Автоматизація", workMode: "Режим роботи", manualShort: "Ручний", automaticShort: "Автоматичний", manualMode: "Ручний — за гарячою клавішею", automaticMode: "Автоматичний — за інтервалом", interval: "Інтервал скриншота, секунд", response: "Відповідь", opacity: "Прозорість тексту", controls: "Керування", shortcut: "Гаряча клавіша", shortcutPlaceholder: "Ctrl+Shift+Q", shortcutHelp: "Ручне введення. Приклади: Ctrl+Shift+Q, Alt+Shift+A, Ctrl+Alt+P або F2.", applyShortcut: "Застосувати гарячу клавішу", save: "Зберегти налаштування", shortcutSettings: "Перейти до налаштувань", saved: "Збережено", saveError: "Помилка збереження", shortcutHint: "Натисніть Ctrl/Alt + клавішу", shortcutFormat: "Формат: Ctrl+Shift+Q або F2", shortcutApplied: "Гарячу клавішу встановлено", shortcutFallback: "Відкрийте about:addons → Керування сполученнями клавіш", loadError: "Не вдалося завантажити налаштування", notAssigned: "Не призначена"
  },
  ru: {
    systemInstructionMode: "Режим системной инструкции",
    systemInstructionStandard: "Стандарт",
    tagline: "Самые быстрые ответы — честно!!!)", connection: "Подключение", apiKey: "Gemini API Key", hideApiKey: "Скрыть API ключ", apiHelpTitle: "Как получить API-ключ?", apiHelpStep1: "Войдите в Google-аккаунт.", apiHelpStep2: "Откройте Google AI Studio и раздел API keys.", apiHelpStep3: "Нажмите Create API key и скопируйте ключ.", apiHelpStep4: "Вставьте ключ сюда; он сохранится автоматически.", apiHelpOpen: "Открыть Google AI Studio", apiHelpWarning: "Не передавайте API-ключ другим и не публикуйте его в интернете.", systemInstruction: "Системная инструкция", automation: "Автоматизация", workMode: "Режим работы", manualShort: "Ручной", automaticShort: "Автоматический", manualMode: "Ручной — по горячей клавише", automaticMode: "Автоматический — по интервалу", interval: "Интервал скриншота, секунд", response: "Ответ", opacity: "Прозрачность текста", controls: "Управление", shortcut: "Горячая клавиша", shortcutPlaceholder: "Ctrl+Shift+Q", shortcutHelp: "Ручной ввод. Примеры: Ctrl+Shift+Q, Alt+Shift+A, Ctrl+Alt+P или F2.", applyShortcut: "Применить горячую клавишу", save: "Сохранить настройки", shortcutSettings: "Перейти в настройки", saved: "Сохранено", saveError: "Ошибка сохранения", shortcutHint: "Нажмите Ctrl/Alt + клавишу", shortcutFormat: "Формат: Ctrl+Shift+Q или F2", shortcutApplied: "Горячую клавішу встановлено", shortcutFallback: "Откройте about:addons → Управление сочетаниями клавиш", loadError: "Не удалось загрузить настройки", notAssigned: "Не назначена"
  },
  en: {
    systemInstructionMode: "System instruction mode",
    systemInstructionStandard: "Standard",
    tagline: "The fastest answers — honestly!!!)", connection: "Connection", apiKey: "Gemini API Key", hideApiKey: "Hide API key", apiHelpTitle: "How to get an API key?", apiHelpStep1: "Sign in to your Google account.", apiHelpStep2: "Open Google AI Studio and the API keys section.", apiHelpStep3: "Click Create API key and copy the key.", apiHelpStep4: "Paste the key here; it will be saved automatically.", apiHelpOpen: "Open Google AI Studio", apiHelpWarning: "Do not share your API key or publish it online.", systemInstruction: "System instruction", automation: "Automation", workMode: "Working mode", manualShort: "Manual", automaticShort: "Automatic", manualMode: "Manual — with a shortcut", automaticMode: "Automatic — by interval", interval: "Screenshot interval, seconds", response: "Response", opacity: "Text opacity", controls: "Controls", shortcut: "Keyboard shortcut", shortcutPlaceholder: "Ctrl+Shift+Q", shortcutHelp: "Manual input. Examples: Ctrl+Shift+Q, Alt+Shift+A, Ctrl+Alt+P or F2.", applyShortcut: "Apply keyboard shortcut", save: "Save settings", shortcutSettings: "Open settings", saved: "Saved", saveError: "Save error", shortcutHint: "Press Ctrl/Alt + a key", shortcutFormat: "Format: Ctrl+Shift+Q or F2", shortcutApplied: "Keyboard shortcut applied", shortcutFallback: "Open about:addons → Manage Extension Shortcuts", loadError: "Could not load settings", notAssigned: "Not assigned"
  }
};
Object.assign(TRANSLATIONS.uk, { apiHelpTitle: "Де отримати API-ключ?" });
Object.assign(TRANSLATIONS.uk, { tagline: "Найшвидші відповіді — чесно!!!)" });
Object.assign(TRANSLATIONS.ru, { tagline: "Самые быстрые ответы — честно!!!)" });
Object.assign(TRANSLATIONS.en, { tagline: "The fastest answers — honestly!!!)" });
Object.assign(TRANSLATIONS.ru, { apiHelpTitle: "Где получить API-ключ?" });
Object.assign(TRANSLATIONS.en, { apiHelpTitle: "Where to get an API key?" });
Object.assign(TRANSLATIONS.uk, { guideToggle: "Інструкція", guideTitle: "Як працює ExamPasser", guideFlow: "Розширення захоплює вибрану область або видиму вкладку, надсилає зображення налаштованій моделі ШІ та показує відповідь у вибраному кутку.", guideBang: "«!» означає, що зображення не розпізнано як тест або на ньому немає тестового запитання.", guideQuestion: "«?» означає, що не вдалося отримати придатну відповідь. Перевірте ключ, з’єднання або ліміт моделі. Часто достатньо просто повторити запит." });
Object.assign(TRANSLATIONS.ru, { guideToggle: "Инструкция", guideTitle: "Как работает ExamPasser", guideFlow: "Расширение захватывает выбранную область или видимую вкладку, отправляет изображение настроенной модели ИИ и показывает ответ в выбранном углу.", guideBang: "«!» означает, что изображение не распознано как тест или на нём нет тестового вопроса.", guideQuestion: "«?» означает, что не удалось получить подходящий ответ. Проверьте ключ, соединение или лимит модели. Часто достаточно просто повторить запрос." });
Object.assign(TRANSLATIONS.en, { guideToggle: "Instructions", guideTitle: "How ExamPasser works", guideFlow: "The extension captures the selected area or visible tab, sends the image to the configured AI model, and shows the answer in the selected corner.", guideBang: "“!” means the image was not recognized as a test or contains no test question.", guideQuestion: "“?” means a usable answer could not be retrieved. Check your key, connection, or model limit. Often, simply retrying is enough." });
Object.assign(TRANSLATIONS.uk, { guideTilde: "«~» перед відповіддю, наприклад «~A», означає, що модель сумнівається у відповіді." });
Object.assign(TRANSLATIONS.ru, { guideTilde: "«~» перед ответом, например «~A», означает, что модель сомневается в его правильности." });
Object.assign(TRANSLATIONS.en, { guideTilde: "A leading “~”, as in “~A”, means the model is unsure about the answer." });
Object.assign(TRANSLATIONS.uk, { precisionMode: "Точність аналізу", fastPrecision: "Швидкий режим", precisionPrecision: "Точний режим" });
Object.assign(TRANSLATIONS.ru, { precisionMode: "Точность анализа", fastPrecision: "Быстрый режим", precisionPrecision: "Точный режим" });
Object.assign(TRANSLATIONS.en, { precisionMode: "Analysis accuracy", fastPrecision: "Fast mode", precisionPrecision: "Precision mode" });
Object.assign(TRANSLATIONS.uk, { winterVibe: "Режим зимового вайбу" });
Object.assign(TRANSLATIONS.ru, { winterVibe: "Режим зимнего вайба" });
Object.assign(TRANSLATIONS.en, { winterVibe: "Winter vibe mode" });
Object.assign(TRANSLATIONS.uk, { apiKeyPlaceholder: "Тут введіть ваш API-ключ..." });
Object.assign(TRANSLATIONS.ru, { apiKeyPlaceholder: "Введите здесь ваш API-ключ..." });
Object.assign(TRANSLATIONS.en, { apiKeyPlaceholder: "Enter your API key here..." });
Object.assign(TRANSLATIONS.uk, { selfUninstallEnabled: "Увімкнути самовидалення", selfUninstallShortcut: "Гаряча клавіша видалення", selfUninstallPlaceholder: "Alt+Shift+K", selfUninstallHelp: "Після натискання розширення видалиться без підтвердження.", applyUninstallShortcut: "Застосувати клавішу видалення" });
Object.assign(TRANSLATIONS.ru, { selfUninstallEnabled: "Включить самоудаление", selfUninstallShortcut: "Горячая клавиша удаления", selfUninstallPlaceholder: "Alt+Shift+K", selfUninstallHelp: "После нажатия расширение удалится без подтверждения.", applyUninstallShortcut: "Применить клавишу удаления" });
Object.assign(TRANSLATIONS.en, { selfUninstallEnabled: "Enable self-uninstall", selfUninstallShortcut: "Uninstall shortcut", selfUninstallPlaceholder: "Alt+Shift+K", selfUninstallHelp: "Pressing it will uninstall the extension without confirmation.", applyUninstallShortcut: "Apply uninstall shortcut" });
Object.assign(TRANSLATIONS.uk, { restoreDefaultInstruction: "Вставити початкову інструкцію", hideInstruction: "Сховати інструкцію", showInstruction: "Показати інструкцію" });
Object.assign(TRANSLATIONS.ru, { restoreDefaultInstruction: "Вставить исходную инструкцию", hideInstruction: "Скрыть инструкцию", showInstruction: "Показать инструкцию" });
Object.assign(TRANSLATIONS.en, { restoreDefaultInstruction: "Insert default instruction", hideInstruction: "Hide instruction", showInstruction: "Show instruction" });
Object.assign(TRANSLATIONS.uk, { requestUsage: "Запити сьогодні: {used} / 500 · залишилось: {remaining}" });
Object.assign(TRANSLATIONS.ru, { requestUsage: "Запросы сегодня: {used} / 500 · осталось: {remaining}" });
Object.assign(TRANSLATIONS.en, { requestUsage: "Requests today: {used} / 500 · remaining: {remaining}" });
Object.assign(TRANSLATIONS.uk, { opacityPreview: "Приклад відповіді: Д, Б" });
Object.assign(TRANSLATIONS.ru, { opacityPreview: "Пример ответа: Д, Б" });
Object.assign(TRANSLATIONS.en, { opacityPreview: "Answer preview: D, B" });
Object.assign(TRANSLATIONS.uk, { captureArea: "Область скриншота", fullViewport: "Вся видима вкладка", testOnly: "Лише область тесту" });
Object.assign(TRANSLATIONS.ru, { captureArea: "Область скриншота", fullViewport: "Вся видимая вкладка", testOnly: "Только область теста" });
Object.assign(TRANSLATIONS.en, { captureArea: "Screenshot area", fullViewport: "Entire visible tab", testOnly: "Test area only" });
Object.assign(TRANSLATIONS.uk, { answerPosition: "Місце відповіді", bottomRight: "Правий нижній кут", bottomLeft: "Лівий нижній кут" });
Object.assign(TRANSLATIONS.ru, { answerPosition: "Место ответа", bottomRight: "Правый нижний угол", bottomLeft: "Левый нижний угол" });
Object.assign(TRANSLATIONS.en, { answerPosition: "Answer position", bottomRight: "Bottom-right corner", bottomLeft: "Bottom-left corner" });
Object.assign(TRANSLATIONS.uk, { analyzeShortcut: "Запуск аналізу", shortcutSettingsFallback: "Відкрийте {url} в адресному рядку браузера." });
Object.assign(TRANSLATIONS.ru, { analyzeShortcut: "Запуск анализа", shortcutSettingsFallback: "Открой {url} в адресной строке браузера." });
Object.assign(TRANSLATIONS.en, { analyzeShortcut: "Run analysis", shortcutSettingsFallback: "Open {url} in your browser’s address bar." });
Object.assign(TRANSLATIONS.uk, { shortcutUnsupportedGecko: "Firefox і Zen не дозволяють розширенню змінювати клавіші. Змініть її вручну: about:addons → ⚙ → Керування сполученнями клавіш.", shortcutUnsupportedChromium: "Цей браузер не підтримує програмну зміну клавіш. Змініть її на сторінці chrome://extensions/shortcuts.", shortcutInvalid: "Браузер відхилив цю комбінацію. Спробуйте іншу.", shortcutReloadNeeded: "Розширення не відповідає. Перезавантажте його на сторінці керування розширеннями і спробуйте ще раз.", shortcutCopied: "Комбінацію скопійовано — вставте її в налаштуваннях браузера." });
Object.assign(TRANSLATIONS.ru, { shortcutUnsupportedGecko: "Firefox и Zen не позволяют расширению менять клавиши. Смени её вручную: about:addons → ⚙ → Управление сочетаниями клавиш.", shortcutUnsupportedChromium: "Этот браузер не поддерживает программную смену клавиш. Смени её на странице chrome://extensions/shortcuts.", shortcutInvalid: "Браузер отклонил эту комбинацию. Попробуй другую.", shortcutReloadNeeded: "Расширение не отвечает. Перезагрузи его на странице управления расширениями и попробуй снова.", shortcutCopied: "Комбинация скопирована — вставь её в настройках браузера." });
Object.assign(TRANSLATIONS.en, { shortcutUnsupportedGecko: "Firefox and Zen do not let an extension change its shortcuts. Change it manually: about:addons → ⚙ → Manage Extension Shortcuts.", shortcutUnsupportedChromium: "This browser does not support programmatic shortcut changes. Change it at chrome://extensions/shortcuts.", shortcutInvalid: "The browser rejected this combination. Try another one.", shortcutReloadNeeded: "The extension is not responding. Reload it on the extension management page and try again.", shortcutCopied: "Combination copied — paste it into the browser settings." });
const apiKeyInput = document.getElementById("api-key");
const hideApiKeyInput = document.getElementById("hide-api-key");
const apiHelpToggle = document.getElementById("api-help-toggle");
const apiHelpContent = document.getElementById("api-help-content");
const guideToggle = document.getElementById("guide-toggle");
const guidePanel = document.getElementById("guide-panel");
const instructionInput = document.getElementById("system-instruction");
const instructionModeSwitch = document.getElementById("system-instruction-mode");
const instructionModeButtons = [...instructionModeSwitch.querySelectorAll(".mode-button")];
const instructionContent = document.getElementById("instruction-content");
const restoreDefaultInstructionButton = document.getElementById("restore-default-instruction");
const captureScopeInput = document.getElementById("capture-scope");
const captureScopeToggle = document.getElementById("capture-scope-toggle");
const captureScopeValue = document.getElementById("capture-scope-value");
const captureScopeMenu = document.getElementById("capture-scope-menu");
const captureScopeOptions = [...document.querySelectorAll("#capture-scope-menu .select-option")];
const captureModeInput = document.getElementById("capture-mode");
const captureIntervalInput = document.getElementById("capture-interval");
const intervalField = document.getElementById("interval-field");
const modeSwitch = document.getElementById("mode-switch");
const modeButtons = [...modeSwitch.querySelectorAll(".mode-button")];
const requestUsage = document.getElementById("request-usage");
const opacityInput = document.getElementById("opacity");
const opacityShell = opacityInput.closest(".range-shell");
const rangeGlint = document.querySelector(".range-glint");
const rangeAnswerLetter = document.querySelector(".range-answer-letter");
const opacityValue = document.getElementById("opacity-value");
const answerLabelsByLanguage = {
  uk: ["А", "Б", "В", "Г", "Д"],
  ru: ["А", "Б", "В", "Г", "Д"],
  en: ["A", "B", "C", "D", "E"]
};
const rareEasterEggByLanguage = {
  uk: "П Е Т Р И К",
  ru: "Е Б Л А Н",
  en: "S O S A L ?"
};
const answerPositionInput = document.getElementById("answer-position");
const answerPositionSwitch = document.getElementById("answer-position-switch");
const positionButtons = [...document.querySelectorAll(".position-button")];
const shortcutInput = document.getElementById("shortcut");
const applyShortcutButton = document.getElementById("apply-shortcut");
const shortcutNote = document.getElementById("shortcut-note");
const selfUninstallEnabledInput = document.getElementById("self-uninstall-enabled");
const uninstallShortcutInput = document.getElementById("uninstall-shortcut");
const applyUninstallShortcutButton = document.getElementById("apply-uninstall-shortcut");
const languageInput = document.getElementById("language");
const languageToggle = document.getElementById("language-toggle");
const languageMenu = document.getElementById("language-menu");
const languageOptions = [...document.querySelectorAll(".language-option")];
const status = document.getElementById("status");
const systemInstructionLabel = document.getElementById("system-instruction-label");
const toggleInstructionButton = document.getElementById("toggle-instruction");
const winterVibeInput = document.getElementById("winter-vibe");
const snowLayer = document.getElementById("snow-layer");
const commandsApi = globalThis.browser?.commands ?? globalThis.chrome?.commands;
const supportsProgrammaticShortcuts = typeof commandsApi?.update === "function";
const shortcutSettingsUrl = getBrowserShortcutSettingsUrl();
const browserShortcutValues = [...document.querySelectorAll("[data-shortcut-command]")];
let browserShortcutAssignments;
let isCapturingShortcut = false;
let instructionCollapsed = false;
let instructionMode = "other";
let moodleInstruction = "";
let snowRafId = 0;
let snowLastTime = 0;
let snowCanvas = null;
let snowCtx = null;
let snowResizeObserver = null;
let snowMutationObserver = null;
let snowflakes = [];
const snowBanks = new Map();
let snowWidth = 0;
let snowHeight = 0;
let snowShedTimer = 0;
const buttonFeedbackTimers = new WeakMap();
let settingsSaveTimer = 0;
let answerPreviewTabRequest = null;
let answerPreviewTabId = null;

if (shortcutSettingsUrl) {
  document.getElementById("shortcut-editor").hidden = true;
  document.getElementById("browser-shortcuts").hidden = false;
  applyUninstallShortcutButton.hidden = true;
  document.getElementById("open-shortcut-settings").addEventListener("click", async () => {
    try {
      await chrome.tabs.create({ url: shortcutSettingsUrl });
    } catch {
      status.textContent = t("shortcutSettingsFallback").replace("{url}", shortcutSettingsUrl);
    }
  });
}

applyLanguage(DEFAULT_LANGUAGE);
void loadSettings();
void loadShortcut().then(() => renderShortcutNote());
void loadRequestUsage();

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "local" && (changes.dailyRequestCount || changes.dailyRequestDate)) void loadRequestUsage();
});

languageInput.addEventListener("change", async () => {
  const language = languageInput.value === "en" ? "en" : languageInput.value === "ru" ? "ru" : DEFAULT_LANGUAGE;
  applyLanguage(language);
  languageToggle.classList.remove("language-changed");
  void languageToggle.offsetWidth;
  languageToggle.classList.add("language-changed");
  setTimeout(() => languageToggle.classList.remove("language-changed"), 500);
  languageToggle.blur();
  await loadRequestUsage();
  await chrome.storage.local.set({ language });
});

languageToggle.addEventListener("click", () => {
  const expanded = languageToggle.getAttribute("aria-expanded") === "true";
  languageToggle.setAttribute("aria-expanded", String(!expanded));
  languageMenu.hidden = expanded;
});

languageOptions.forEach((option) => option.addEventListener("click", () => {
  languageInput.value = option.dataset.value;
  languageMenu.hidden = true;
  languageToggle.setAttribute("aria-expanded", "false");
  languageInput.dispatchEvent(new Event("change", { bubbles: true }));
}));

document.addEventListener("click", (event) => {
  if (!event.target.closest("#language-picker")) {
    languageMenu.hidden = true;
    languageToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && languageToggle.getAttribute("aria-expanded") === "true") {
    languageMenu.hidden = true;
    languageToggle.setAttribute("aria-expanded", "false");
    languageToggle.focus();
  }
});

hideApiKeyInput.addEventListener("change", async () => {
  apiKeyInput.type = hideApiKeyInput.checked ? "password" : "text";
  scheduleSettingsSave();
});

apiKeyInput.addEventListener("input", scheduleSettingsSave);

guideToggle.addEventListener("click", () => {
  const expanded = guideToggle.getAttribute("aria-expanded") !== "true";
  guideToggle.setAttribute("aria-expanded", String(expanded));
  guidePanel.classList.toggle("open", expanded);
  guidePanel.setAttribute("aria-hidden", String(!expanded));
});

apiHelpToggle.addEventListener("click", () => {
  const expanded = apiHelpToggle.getAttribute("aria-expanded") === "true";
  apiHelpToggle.setAttribute("aria-expanded", String(!expanded));
  if (expanded) {
    apiHelpContent.classList.remove("open");
    setTimeout(() => {
      if (apiHelpToggle.getAttribute("aria-expanded") !== "true") apiHelpContent.hidden = true;
    }, 360);
  } else {
    apiHelpContent.hidden = false;
    requestAnimationFrame(() => apiHelpContent.classList.add("open"));
  }
  apiHelpToggle.classList.toggle("open", !expanded);
  if (!expanded) setTimeout(() => apiHelpToggle.classList.remove("open"), 500);
});

opacityInput.addEventListener("input", () => {
  opacityValue.textContent = Number(opacityInput.value).toFixed(2);
  updateOpacitySliderStyle();
  void updateAnswerPreview();
  scheduleSettingsSave();
});
window.addEventListener("pagehide", () => {
  answerPreviewTabRequest = null;
  if (answerPreviewTabId != null) {
    void chrome.tabs.sendMessage(answerPreviewTabId, { type: "preview-answer-clear" }).catch(() => {});
    answerPreviewTabId = null;
  }
});
rangeGlint.addEventListener("animationiteration", (event) => {
  if (event.animationName === "range-glint-run") setRandomAnswerLetter();
});
setRandomAnswerLetter();
instructionInput.addEventListener("input", () => {
  resizeInstructionInput();
  void saveInstruction(instructionInput.value.trim());
});
instructionModeButtons.forEach((button) => button.addEventListener("click", () => {
  if (button.dataset.mode !== instructionMode) insertInstructionPreset(button.dataset.mode);
}));
captureScopeToggle.addEventListener("click", () => {
  const expanded = captureScopeToggle.getAttribute("aria-expanded") === "true";
  captureScopeToggle.setAttribute("aria-expanded", String(!expanded));
  captureScopeMenu.hidden = expanded;
});
captureScopeOptions.forEach((option) => option.addEventListener("click", () => {
  setCaptureScope(option.dataset.value);
  captureScopeToggle.setAttribute("aria-expanded", "false");
  captureScopeMenu.hidden = true;
  scheduleSettingsSave();
}));
document.addEventListener("click", (event) => {
  if (!event.target.closest("#capture-scope-picker")) {
    captureScopeToggle.setAttribute("aria-expanded", "false");
    captureScopeMenu.hidden = true;
  }
});
toggleInstructionButton.addEventListener("click", () => {
  const willCollapse = !instructionCollapsed;
  setInstructionCollapsed(willCollapse);
  toggleInstructionButton.classList.remove("feedback-show", "feedback-hide");
  void toggleInstructionButton.offsetWidth;
  toggleInstructionButton.classList.add(willCollapse ? "feedback-hide" : "feedback-show");
  setTimeout(() => toggleInstructionButton.classList.remove("feedback-show", "feedback-hide"), 600);
  void chrome.storage.local.set({ systemInstructionCollapsed: instructionCollapsed });
});
restoreDefaultInstructionButton.addEventListener("click", () => {
  if (!insertInstructionPreset(instructionMode)) return;
  showButtonSuccess(restoreDefaultInstructionButton);
  status.textContent = t("restoreDefaultInstruction");
});
winterVibeInput.addEventListener("change", () => {
  renderSnow();
  void chrome.storage.local.set({ winterVibe: winterVibeInput.checked });
});
captureModeInput.addEventListener("change", () => { updateCaptureModeState(); scheduleSettingsSave(); });
modeButtons.forEach((button) => button.addEventListener("click", () => {
  captureModeInput.value = button.dataset.mode;
  updateCaptureModeState();
  scheduleSettingsSave();
}));
captureIntervalInput.addEventListener("input", scheduleSettingsSave);
positionButtons.forEach((button) => button.addEventListener("click", () => {
  answerPositionInput.value = button.dataset.position === "bottom-left" ? "bottom-left" : "bottom-right";
  updateAnswerPositionState();
  scheduleSettingsSave();
}));

async function persistSettings() {
  try {
    await chrome.storage.local.set({ apiKey: apiKeyInput.value.trim(), apiKeyHidden: hideApiKeyInput.checked, language: languageInput.value === "en" ? "en" : languageInput.value === "ru" ? "ru" : DEFAULT_LANGUAGE, systemInstructionCollapsed: instructionCollapsed, captureScope: captureScopeInput.value === "test" ? "test" : "full", captureMode: captureModeInput.value === "automatic" ? "automatic" : "manual", captureIntervalSeconds: normalizeInterval(captureIntervalInput.value), modelMode: "fast", precisionMode: "precision", opacity: normalizeOpacity(opacityInput.value), answerPosition: answerPositionInput.value === "bottom-left" ? "bottom-left" : "bottom-right", winterVibe: winterVibeInput.checked, selfUninstallEnabled: selfUninstallEnabledInput.checked });
  } catch { status.textContent = t("saveError"); }
}
function scheduleSettingsSave() {
  clearTimeout(settingsSaveTimer);
  settingsSaveTimer = setTimeout(() => void persistSettings(), 250);
}

applyShortcutButton.addEventListener("click", () => void applyShortcut(shortcutInput.value));
applyUninstallShortcutButton.addEventListener("click", () => void applyShortcut(uninstallShortcutInput.value, "uninstall-extension", applyUninstallShortcutButton));
selfUninstallEnabledInput.addEventListener("change", scheduleSettingsSave);
shortcutInput.addEventListener("keydown", (event) => {
  const capturedShortcut = getShortcutFromEvent(event);
  if (capturedShortcut) { event.preventDefault(); shortcutInput.value = capturedShortcut; status.textContent = t("shortcutHint"); return; }
  if (event.key === "Enter") { event.preventDefault(); void applyShortcut(shortcutInput.value); }
});
shortcutInput.addEventListener("focus", () => { isCapturingShortcut = true; status.textContent = t("shortcutHint"); });
shortcutInput.addEventListener("blur", () => { isCapturingShortcut = false; });
uninstallShortcutInput.addEventListener("keydown", (event) => {
  const capturedShortcut = getShortcutFromEvent(event);
  if (capturedShortcut) { event.preventDefault(); uninstallShortcutInput.value = capturedShortcut; status.textContent = t("shortcutHint"); return; }
  if (event.key === "Enter") { event.preventDefault(); void applyShortcut(uninstallShortcutInput.value, "uninstall-extension", applyUninstallShortcutButton); }
});
document.addEventListener("keydown", (event) => {
  if (!isCapturingShortcut) return;
  const capturedShortcut = getShortcutFromEvent(event);
  if (!capturedShortcut) return;
  event.preventDefault(); event.stopPropagation(); shortcutInput.value = capturedShortcut; status.textContent = t("shortcutHint");
}, true);

async function applyShortcut(value, commandName = "analyze-screen", button = applyShortcutButton) {
  const shortcut = normalizeShortcut(value);
  if (!shortcut) { status.textContent = t("shortcutFormat"); return; }
  const targetInput = commandName === "uninstall-extension" ? uninstallShortcutInput : shortcutInput;
  if (!supportsProgrammaticShortcuts) {
    await showManualShortcutRoute(shortcut, targetInput);
    return;
  }
  try {
    const result = await chrome.runtime.sendMessage({ type: "update-shortcut", commandName, shortcut });
    if (result?.code === "shortcut-unsupported") { await showManualShortcutRoute(shortcut, targetInput); return; }
    if (!result?.ok) throw new Error(result?.error || t("shortcutFormat"));
    targetInput.value = shortcut; renderShortcutNote(); showButtonSuccess(button); status.textContent = t("shortcutApplied");
  } catch (error) {
    console.error("ExamPasser shortcut update failed:", error);
    status.textContent = describeShortcutError(error);
  }
}

function describeShortcutError(error) {
  const message = String(error?.message ?? "");
  if (/establish connection|receiving end|message port closed/i.test(message)) return t("shortcutReloadNeeded");
  if (/invalid|not a valid|already in use|duplicate|conflict/i.test(message)) return t("shortcutInvalid");
  return message || t("shortcutFormat");
}

async function showManualShortcutRoute(shortcut, targetInput) {
  // The browser refuses programmatic updates, so keep the requested combination
  // selected for copying and point the user to the native shortcut settings.
  targetInput.value = shortcut;
  targetInput.focus();
  targetInput.select();
  renderShortcutNote();
  const instructions = shortcutUnsupportedMessage();
  status.textContent = instructions;
  try {
    await navigator.clipboard.writeText(shortcut);
    status.textContent = `${instructions} ${t("shortcutCopied")}`;
  } catch {
    // Copying is a convenience only; the instructions above are enough on their own.
  }
}

function detectBrowserFamily() {
  // Firefox and Zen expose the `browser` namespace (and getBrowserInfo) globally.
  if (globalThis.browser?.runtime?.getBrowserInfo) return "gecko";
  const userAgent = globalThis.navigator?.userAgent ?? "";
  return /Firefox\/|Zen\//i.test(userAgent) ? "gecko" : "chromium";
}

function getBrowserShortcutSettingsUrl() {
  if (supportsProgrammaticShortcuts || detectBrowserFamily() === "gecko") return "";
  const userAgent = globalThis.navigator?.userAgent ?? "";
  return /OPR\//i.test(userAgent) ? "opera://extensions/shortcuts" : "chrome://extensions/shortcuts";
}

function shortcutUnsupportedMessage() {
  return t(detectBrowserFamily() === "gecko" ? "shortcutUnsupportedGecko" : "shortcutUnsupportedChromium");
}

function renderShortcutNote() {
  if (!shortcutNote) return;
  if (supportsProgrammaticShortcuts || shortcutSettingsUrl) { shortcutNote.hidden = true; shortcutNote.textContent = ""; return; }
  shortcutNote.textContent = shortcutUnsupportedMessage();
  shortcutNote.hidden = false;
}

async function loadSettings() {
  try {
    const settings = await chrome.storage.local.get({ apiKey: "", apiKeyHidden: false, language: DEFAULT_LANGUAGE, systemInstruction: "", moodleSystemInstruction: "", systemInstructionMode: "other", systemInstructionCollapsed: false, captureScope: "full", captureMode: "manual", captureIntervalSeconds: 60, modelMode: "fast", precisionMode: "fast", opacity: DEFAULT_OPACITY, answerPosition: "bottom-right", winterVibe: true, selfUninstallEnabled: true });
    apiKeyInput.value = typeof settings.apiKey === "string" ? settings.apiKey : "";
    hideApiKeyInput.checked = settings.apiKeyHidden === true;
    apiKeyInput.type = hideApiKeyInput.checked ? "password" : "text";
    languageInput.value = settings.language === "en" || settings.language === "ru" ? settings.language : DEFAULT_LANGUAGE; applyLanguage(languageInput.value);
    setInstructionCollapsed(settings.systemInstructionCollapsed === true, false, false);
    setCaptureScope(settings.captureScope === "test" ? "test" : "full", false);
    captureModeInput.value = settings.captureMode === "automatic" ? "automatic" : "manual";
    const savedInterval = (settings.captureIntervalSeconds ?? (Number(settings.captureIntervalMinutes) * 60)) || 60;
    captureIntervalInput.value = String(normalizeInterval(savedInterval)); updateCaptureModeState();
    opacityInput.value = String(normalizeOpacity(settings.opacity));
    opacityValue.textContent = Number(opacityInput.value).toFixed(2);
    updateOpacitySliderStyle();
    answerPositionInput.value = settings.answerPosition === "bottom-left" ? "bottom-left" : "bottom-right";
    updateAnswerPositionState();
    winterVibeInput.checked = settings.winterVibe !== false;
    selfUninstallEnabledInput.checked = settings.selfUninstallEnabled !== false;
    renderSnow();
    await loadInstructionSettings(settings);
  } catch { status.textContent = t("loadError"); }
}

async function loadInstructionSettings(settings) {
  moodleInstruction = await fetch(chrome.runtime.getURL("moodle-instruction.txt"))
    .then((response) => response.ok ? response.text() : "")
    .catch(() => "");

  const mode = settings.systemInstructionMode === "moodle" ? "moodle" : "other";
  const savedInstruction = mode === "moodle" ? settings.moodleSystemInstruction : settings.systemInstruction;
  const instruction = typeof savedInstruction === "string" && savedInstruction.trim()
    ? savedInstruction
    : getInstructionPreset(mode);

  setInstructionMode(mode, instruction);
  if (!instruction) status.textContent = t("loadError");
  instructionModeButtons.forEach((button) => { button.disabled = false; });
  instructionInput.disabled = false;
  restoreDefaultInstructionButton.disabled = false;
}

async function loadRequestUsage() {
  try {
    const today = getPacificDateKey();
    const usage = await chrome.storage.local.get({ dailyRequestDate: today, dailyRequestCount: 0 });
    const used = usage.dailyRequestDate === today ? Math.min(DAILY_REQUEST_LIMIT, Math.max(0, Number(usage.dailyRequestCount) || 0)) : 0;
    requestUsage.textContent = t("requestUsage").replace("{used}", String(used)).replace("{remaining}", String(Math.max(0, DAILY_REQUEST_LIMIT - used)));
  } catch {
    requestUsage.textContent = t("requestUsage").replace("{used}", "?").replace("{remaining}", "?");
  }
}

function getPacificDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const values = Object.fromEntries(parts.filter(({ type }) => type !== "literal").map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

async function loadShortcut() {
  try {
    const commands = await commandsApi.getAll();
    if (shortcutSettingsUrl) {
      browserShortcutAssignments = commands;
      renderBrowserShortcutAssignments();
      return;
    }
    const command = commands.find(({ name }) => name === "analyze-screen");
    const uninstallCommand = commands.find(({ name }) => name === "uninstall-extension");
    // Unassigned commands stay empty so the localized placeholder shows the example.
    shortcutInput.value = command?.shortcut || "";
    uninstallShortcutInput.value = uninstallCommand?.shortcut || "";
  } catch {
    if (shortcutSettingsUrl) status.textContent = t("loadError");
    else shortcutInput.value = "Alt+Q";
  }
}

function renderBrowserShortcutAssignments() {
  if (!browserShortcutAssignments) return;
  for (const element of browserShortcutValues) {
    const command = browserShortcutAssignments.find(({ name }) => name === element.dataset.shortcutCommand);
    element.textContent = command?.shortcut || t("notAssigned");
  }
}

function applyLanguage(language) {
  const selectedLanguage = TRANSLATIONS[language] ? language : DEFAULT_LANGUAGE;
  languageInput.value = selectedLanguage; document.documentElement.lang = selectedLanguage;
  updateLanguagePicker(selectedLanguage);
  document.querySelectorAll("[data-i18n]").forEach((element) => { const value = TRANSLATIONS[selectedLanguage][element.dataset.i18n]; if (value) element.textContent = value; });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { const value = TRANSLATIONS[selectedLanguage][element.dataset.i18nPlaceholder]; if (value) element.placeholder = value; });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => { const value = TRANSLATIONS[selectedLanguage][element.dataset.i18nTitle]; if (value) { element.title = value; element.setAttribute("aria-label", value); } });
  updateInstructionToggleText();
  updateCaptureScopePicker();
  renderShortcutNote();
  renderBrowserShortcutAssignments();
  setRandomAnswerLetter();
}

function updateLanguagePicker(language) {
  const languageLabels = { uk: "UA", ru: "RU", en: "EN" };
  const current = languageToggle.querySelector(".language-current");
  const currentFlag = current.querySelector(".language-flag");
  currentFlag.className = `language-flag language-flag-${language}`;
  current.lastElementChild.textContent = languageLabels[language];
  languageOptions.forEach((option) => {
    const selected = option.dataset.value === language;
    option.setAttribute("aria-selected", String(selected));
  });
}

function t(key) { const language = languageInput?.value === "en" ? "en" : languageInput?.value === "ru" ? "ru" : DEFAULT_LANGUAGE; return TRANSLATIONS[language][key] || TRANSLATIONS[DEFAULT_LANGUAGE][key] || key; }
function showButtonSuccess(button) {
  const previousTimer = buttonFeedbackTimers.get(button);
  if (previousTimer) clearTimeout(previousTimer);
  button.classList.remove("pressed");
  button.classList.add("success");
  const timer = setTimeout(() => {
    button.classList.remove("success");
    buttonFeedbackTimers.delete(button);
  }, 1400);
  buttonFeedbackTimers.set(button, timer);
}
function updateCaptureModeState() {
  const isAutomatic = captureModeInput.value === "automatic";
  modeSwitch.classList.toggle("automatic", isAutomatic);
  captureIntervalInput.disabled = !isAutomatic;
  intervalField.classList.toggle("hidden", !isAutomatic);
  modeButtons.forEach((button) => button.classList.toggle("active", button.dataset.mode === captureModeInput.value));
}

function updateAnswerPositionState() {
  const isLeft = answerPositionInput.value === "bottom-left";
  answerPositionSwitch.classList.toggle("left", isLeft);
  positionButtons.forEach((button) => button.classList.toggle("active", (button.dataset.position === "bottom-left") === isLeft));
}
function setCaptureScope(value, persist = false) {
  captureScopeInput.value = value === "test" ? "test" : "full";
  updateCaptureScopePicker();
  if (persist) void chrome.storage.local.set({ captureScope: captureScopeInput.value });
}
function updateCaptureScopePicker() {
  if (!captureScopeValue) return;
  const isTest = captureScopeInput.value === "test";
  captureScopeValue.textContent = t(isTest ? "testOnly" : "fullViewport");
  captureScopeOptions.forEach((option) => {
    option.classList.toggle("selected", option.dataset.value === captureScopeInput.value);
    option.setAttribute("aria-selected", String(option.dataset.value === captureScopeInput.value));
  });
}
function getInstructionPreset(mode) {
  return mode === "moodle" ? moodleInstruction : DEFAULT_SYSTEM_INSTRUCTION;
}
function setInstructionMode(mode, instruction) {
  instructionMode = mode;
  instructionModeSwitch.classList.toggle("moodle", mode === "moodle");
  instructionModeButtons.forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  instructionInput.value = instruction;
  resizeInstructionInput();
  instructionInput.scrollTop = 0;
}
function insertInstructionPreset(mode) {
  const instruction = getInstructionPreset(mode);
  if (!instruction) {
    status.textContent = t("loadError");
    return false;
  }

  setInstructionMode(mode, instruction);
  void saveInstruction("");
  return true;
}
async function saveInstruction(instruction) {
  const key = instructionMode === "moodle" ? "moodleSystemInstruction" : "systemInstruction";
  try {
    await chrome.storage.local.set({ systemInstructionMode: instructionMode, [key]: instruction });
  } catch { status.textContent = t("saveError"); }
}
function setInstructionCollapsed(collapsed, resize = true, animate = true) {
  instructionCollapsed = collapsed === true;
  instructionContent.classList.toggle("collapsed", instructionCollapsed);
  instructionContent.setAttribute("aria-hidden", String(instructionCollapsed));
  toggleInstructionButton.setAttribute("aria-expanded", String(!instructionCollapsed));
  systemInstructionLabel.setAttribute("aria-expanded", String(!instructionCollapsed));
  updateInstructionToggleText();
  if (animate) {
    systemInstructionLabel.classList.remove("label-animate");
    void systemInstructionLabel.offsetWidth;
    systemInstructionLabel.classList.add("label-animate");
    setTimeout(() => systemInstructionLabel.classList.remove("label-animate"), 350);
  }
  if (resize && !instructionCollapsed) requestAnimationFrame(resizeInstructionInput);
}
function updateInstructionToggleText() {
  if (!toggleInstructionButton) return;
  toggleInstructionButton.textContent = t(instructionCollapsed ? "showInstruction" : "hideInstruction");
}
function resizeInstructionInput() {
  instructionInput.style.height = "auto";
  instructionInput.style.height = `${instructionInput.scrollHeight}px`;
}
function normalizeInterval(value) { const number = Number(value); if (!Number.isFinite(number)) return 60; return Math.min(86400, Math.max(20, Math.round(number))); }

function normalizeShortcut(value) {
  const parts = String(value).split("+").map((part) => part.trim()).filter(Boolean); if (parts.length === 0 || parts.length > 3) return "";
  const key = parts.at(-1).toUpperCase();
  const modifiers = parts.slice(0, -1).map((part) => { const normalized = part.toLowerCase(); return normalized === "ctrl" ? "Ctrl" : normalized === "alt" ? "Alt" : normalized === "shift" ? "Shift" : ""; });
  if (modifiers.some((modifier) => !modifier || modifiers.indexOf(modifier) !== modifiers.lastIndexOf(modifier))) return "";
  const allowedKey = /^[A-Z0-9]$/.test(key) || /^(F[1-9]|F1[0-9]|Home|End|PageUp|PageDown|Space|Insert|Delete|Up|Down|Left|Right|Comma|Period)$/.test(key);
  if (!allowedKey) return "";
  if (modifiers.length === 0) return /^F(?:[1-9]|1[0-9])$/.test(key) ? key : "";
  if (!modifiers.includes("Ctrl") && !modifiers.includes("Alt")) return "";
  return [...modifiers, key].join("+");
}

function getShortcutFromEvent(event) {
  const modifiers = []; if (event.ctrlKey) modifiers.push("Ctrl"); if (event.altKey) modifiers.push("Alt"); if (event.shiftKey) modifiers.push("Shift");
  const keyMap = { " ": "Space", ",": "Comma", ".": "Period", ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right" };
  const key = keyMap[event.key] || (event.key.length === 1 ? event.key.toUpperCase() : event.key);
  const isValidKey = /^[A-Z0-9]$/.test(key) || /^(F[1-9]|F1[0-9]|Home|End|PageUp|PageDown|Space|Insert|Delete|Up|Down|Left|Right|Comma|Period)$/.test(key);
  if (!isValidKey || (!modifiers.includes("Ctrl") && !modifiers.includes("Alt"))) return "";
  return [...modifiers, key].join("+");
}

function normalizeOpacity(value) { const number = Number(value); if (!Number.isFinite(number)) return DEFAULT_OPACITY; return Math.min(1, Math.max(0.1, Math.round(number / 0.05) * 0.05)); }

function updateOpacitySliderStyle() {
  const min = Number(opacityInput.min) || 0.1;
  const max = Number(opacityInput.max) || 1;
  const value = Number(opacityInput.value);
  const progress = Number.isFinite(value) ? ((value - min) / (max - min)) * 100 : 45;
  const normalizedProgress = Math.min(100, Math.max(0, progress));
  const progressValue = `${normalizedProgress}%`;
  const thumbWidth = 6;
  const rangeWidth = opacityInput.clientWidth || opacityShell.clientWidth;
  const thumbPosition = thumbWidth / 2 + (normalizedProgress / 100) * Math.max(0, rangeWidth - thumbWidth);
  opacityInput.style.setProperty("--range-progress", progressValue);
  opacityShell.style.setProperty("--range-progress", progressValue);
  opacityShell.style.setProperty("--range-thumb-position", `${thumbPosition}px`);
}

function setRandomAnswerLetter() {
  const current = rangeAnswerLetter.textContent;
  const language = languageInput.value === "en" ? "en" : languageInput.value === "ru" ? "ru" : DEFAULT_LANGUAGE;
  const rareEasterEgg = rareEasterEggByLanguage[language];
  const isRareEasterEgg = Boolean(rareEasterEgg) && Math.random() < 1 / 500;
  rangeAnswerLetter.classList.toggle("word-event", isRareEasterEgg);
  rangeGlint.classList.toggle("word-event", isRareEasterEgg);
  if (isRareEasterEgg) {
    rangeAnswerLetter.textContent = rareEasterEgg;
    return;
  }
  const answerLabels = answerLabelsByLanguage[language] || answerLabelsByLanguage.uk;
  const choices = answerLabels.filter((label) => label !== current);
  rangeAnswerLetter.textContent = choices[Math.floor(Math.random() * choices.length)];
}

async function updateAnswerPreview() {
  const tabRequest = answerPreviewTabRequest ??= chrome.runtime.sendMessage({ type: "prepare-answer-preview" });
  try {
    const tabId = await tabRequest;
    if (tabRequest !== answerPreviewTabRequest || tabId == null) return;

    answerPreviewTabId = tabId;
    const labels = answerLabelsByLanguage[languageInput.value] ?? answerLabelsByLanguage[DEFAULT_LANGUAGE];
    await chrome.tabs.sendMessage(tabId, {
      type: "preview-answer",
      opacity: normalizeOpacity(opacityInput.value),
      answerPosition: answerPositionInput.value,
      text: labels.slice(0, 2).join(", ")
    });
  } catch {
    if (tabRequest === answerPreviewTabRequest) answerPreviewTabRequest = null;
  }
}

function renderSnow() {
  document.body.classList.toggle("winter-vibe-active", winterVibeInput.checked);
  if (winterVibeInput.checked) startSnow();
  else stopSnow();
}

function startSnow() {
  if (snowRafId) return;
  snowCanvas = document.createElement("canvas");
  snowCanvas.className = "snow-canvas";
  snowLayer.replaceChildren(snowCanvas);
  snowCtx = snowCanvas.getContext("2d");

  if (typeof ResizeObserver === "function") {
    snowResizeObserver = new ResizeObserver(handleSnowResize);
    snowResizeObserver.observe(snowLayer);
  }
  if (typeof MutationObserver === "function") {
    snowMutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.target === snowLayer || mutation.target.classList?.contains("snow-bank-canvas")) continue;
        if (mutation.type === "childList") {
          const onlyBankChange = [...mutation.addedNodes, ...mutation.removedNodes]
            .every((node) => node.nodeType === 1 && node.classList?.contains("snow-bank-canvas"));
          if (onlyBankChange) continue;
        }
        syncSnowBankHosts();
        break;
      }
    });
    snowMutationObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["hidden", "class"],
      childList: true,
      subtree: true
    });
  }
  window.addEventListener("resize", handleSnowResize);

  syncSnowBankHosts();
  resizeSnowCanvas();
  initSnowflakes();
  snowShedTimer = 7 + Math.random() * 6;

  snowLastTime = performance.now();
  snowRafId = requestAnimationFrame(tickSnow);
}

function stopSnow() {
  if (snowRafId) cancelAnimationFrame(snowRafId);
  snowRafId = 0;
  snowLastTime = 0;
  if (snowResizeObserver) {
    snowResizeObserver.disconnect();
    snowResizeObserver = null;
  }
  if (snowMutationObserver) {
    snowMutationObserver.disconnect();
    snowMutationObserver = null;
  }
  window.removeEventListener("resize", handleSnowResize);
  snowLayer.replaceChildren();
  for (const bank of snowBanks.values()) {
    bank.canvas.remove();
  }
  snowBanks.clear();
  snowCanvas = null;
  snowCtx = null;
  snowflakes = [];
  snowShedTimer = 0;
}

function getSnowBankHosts() {
  return [...document.querySelectorAll(".section, #guide-panel.open, .language-menu:not([hidden]), .select-menu:not([hidden])")];
}

function syncSnowBankHosts() {
  const activeHosts = new Set(getSnowBankHosts());
  for (const [host, bank] of snowBanks.entries()) {
    if (activeHosts.has(host)) continue;
    bank.canvas.remove();
    if (snowResizeObserver) snowResizeObserver.unobserve(host);
    snowBanks.delete(host);
  }
  for (const host of activeHosts) {
    if (snowBanks.has(host)) continue;
    if (host.classList.contains("section")) host.classList.add("snow-bank-host");
    const isMenu = host.classList.contains("language-menu") || host.classList.contains("select-menu");
    const canvas = document.createElement("canvas");
    canvas.className = isMenu ? "snow-bank-canvas menu-bank" : "snow-bank-canvas";
    canvas.setAttribute("aria-hidden", "true");
    host.append(canvas);
    const bank = {
      canvas,
      ctx: canvas.getContext("2d"),
      width: 0,
      height: 18,
      heights: null,
      target: null,
      progress: 0,
      isMenu
    };
    snowBanks.set(host, bank);
    if (snowResizeObserver) snowResizeObserver.observe(host);
    resizeSnowBank(host, bank);
  }
}

function handleSnowResize(entries) {
  if (!Array.isArray(entries)) {
    resizeSnowCanvas();
    for (const [host, bank] of snowBanks.entries()) resizeSnowBank(host, bank);
    return;
  }
  for (const entry of entries) {
    if (entry.target === snowLayer) resizeSnowCanvas();
    else {
      const bank = snowBanks.get(entry.target);
      if (bank) resizeSnowBank(entry.target, bank);
    }
  }
}

function resizeSnowCanvas() {
  if (!snowCanvas || !snowCtx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  snowWidth = Math.max(1, snowLayer.clientWidth || document.documentElement.clientWidth);
  snowHeight = Math.max(1, snowLayer.clientHeight || document.documentElement.clientHeight);
  snowCanvas.width = Math.round(snowWidth * dpr);
  snowCanvas.height = Math.round(snowHeight * dpr);
  snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function resizeSnowBank(host, bank) {
  if (!bank.ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const inset = bank.isMenu ? 12 : 16;
  const nextWidth = Math.max(24, Math.round(host.clientWidth - inset));
  bank.height = bank.canvas.clientHeight || 18;
  if (nextWidth !== bank.width || !bank.heights) {
    bank.width = nextWidth;
    initSnowBankProfile(bank);
  }
  bank.canvas.width = Math.round(bank.width * dpr);
  bank.canvas.height = Math.round(bank.height * dpr);
  bank.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function initSnowBankProfile(bank) {
  const cols = Math.max(18, Math.ceil(bank.width / 2));
  bank.heights = new Float32Array(cols);
  bank.target = new Float32Array(cols);
  const p1 = Math.random() * Math.PI * 2;
  const p2 = Math.random() * Math.PI * 2;
  const p3 = Math.random() * Math.PI * 2;
  const baseScale = bank.isMenu ? 0.72 : 1;
  for (let i = 0; i < cols; i += 1) {
    const t = i / (cols - 1);
    const edgeFade = Math.min(1, t / 0.08) * Math.min(1, (1 - t) / 0.08);
    const smoothEdge = edgeFade * edgeFade * (3 - 2 * edgeFade);
    const wave = (5.2
      + 1.5 * Math.sin(t * Math.PI * 5 + p1)
      + 0.95 * Math.sin(t * Math.PI * 11 + p2)
      + 0.6 * Math.cos(t * Math.PI * 19 + p3)) * baseScale;
    bank.target[i] = Math.max(1.2, wave) * smoothEdge;
  }
}

function initSnowflakes() {
  const area = Math.max(1, snowWidth * snowHeight);
  const count = Math.max(45, Math.min(110, Math.round(area / 3600)));
  snowflakes = [];
  for (let i = 0; i < count; i += 1) {
    snowflakes.push(createSnowflake(Math.random() * snowHeight));
  }
}

function createSnowflake(initialY = -6) {
  const radius = 0.75 + Math.random() * 1.85;
  return {
    x: Math.random() * Math.max(1, snowWidth),
    y: initialY,
    r: radius,
    speedY: 16 + radius * 10 + Math.random() * 10,
    driftX: (Math.random() - 0.5) * 8,
    swayAmp: 5 + Math.random() * 12,
    swayFreq: 0.7 + Math.random() * 1.1,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.25 + Math.random() * 0.6,
    soft: radius > 1.45 || Math.random() < 0.4
  };
}

function tickSnow(now) {
  if (!winterVibeInput.checked || !snowCtx) {
    stopSnow();
    return;
  }
  const dt = Math.min(0.05, Math.max(0.001, (now - snowLastTime) / 1000));
  snowLastTime = now;
  const elapsed = now / 1000;

  const bankRects = [];
  for (const bank of snowBanks.values()) {
    if (!bank.heights || bank.width <= 0) continue;
    const rect = bank.canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) bankRects.push({ bank, rect });
  }

  maybeShedSnow(dt, bankRects);

  snowCtx.clearRect(0, 0, snowWidth, snowHeight);
  for (let i = 0; i < snowflakes.length; i += 1) {
    const flake = snowflakes[i];
    if (flake.ephemeral) {
      flake.speedY = Math.min(62, flake.speedY + dt * 16);
      flake.driftX *= Math.max(0, 1 - dt * 1.1);
    }
    flake.y += flake.speedY * dt;
    flake.x += (flake.driftX + Math.sin(elapsed * flake.swayFreq + flake.phase) * flake.swayAmp) * dt;

    if (flake.x < -8) flake.x = snowWidth + 8;
    else if (flake.x > snowWidth + 8) flake.x = -8;

    for (let b = 0; b < bankRects.length; b += 1) {
      const { bank, rect } = bankRects[b];
      if (flake.skipDepositUntilY && flake.y < flake.skipDepositUntilY) continue;
      if (flake.y >= rect.bottom - 2 && flake.y <= rect.bottom + flake.speedY * dt + 2) {
        if (flake.x >= rect.left && flake.x <= rect.right) {
          depositSnowAt(bank, (flake.x - rect.left) / Math.max(1, rect.width), flake.r * 0.22);
        }
      }
    }

    if (flake.y > snowHeight + 8) {
      if (flake.ephemeral) {
        snowflakes.splice(i, 1);
        i -= 1;
      } else {
        snowflakes[i] = createSnowflake(-4 - Math.random() * 12);
      }
      continue;
    }

    if (flake.soft) {
      snowCtx.fillStyle = `rgba(235, 247, 255, ${flake.alpha * 0.24})`;
      snowCtx.beginPath();
      snowCtx.arc(flake.x, flake.y, flake.r * 2.1, 0, Math.PI * 2);
      snowCtx.fill();
    }
    snowCtx.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
    snowCtx.beginPath();
    snowCtx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    snowCtx.fill();
  }

  for (const bank of snowBanks.values()) {
    if (!bank.ctx || !bank.heights || !bank.target) continue;
    updateSnowBank(bank, dt);
    drawSnowBank(bank);
  }

  snowRafId = requestAnimationFrame(tickSnow);
}

function maybeShedSnow(dt, bankRects) {
  snowShedTimer -= dt;
  if (snowShedTimer > 0) return;
  snowShedTimer = 8 + Math.random() * 8;

  const candidates = bankRects.filter(({ bank, rect }) => bank.progress > 0.4 && rect.bottom > 0 && rect.top < snowHeight);
  if (!candidates.length) return;

  const { bank, rect } = candidates[Math.floor(Math.random() * candidates.length)];
  const cols = bank.heights.length;
  if (cols < 12) return;

  const fromLeft = Math.random() < 0.5;
  const dir = fromLeft ? -1 : 1;
  const center = fromLeft
    ? 2 + Math.floor(Math.random() * 4)
    : cols - 3 - Math.floor(Math.random() * 4);

  const shedX = fromLeft ? rect.left + 2 : rect.right - 2;
  const shedY = rect.bottom - Math.max(1.2, bank.heights[center]);
  const spread = 3;
  for (let offset = -spread; offset <= spread; offset += 1) {
    const idx = center + offset;
    if (idx <= 1 || idx >= cols - 2) continue;
    const falloff = 1 - Math.abs(offset) / (spread + 1);
    bank.heights[idx] = Math.max(0.3, bank.heights[idx] - 1.1 * falloff);
  }

  const count = 4 + Math.floor(Math.random() * 3);
  for (let i = 0; i < count; i += 1) {
    const radius = 0.85 + Math.random() * 1.3;
    snowflakes.push({
      x: shedX + dir * Math.random() * 4,
      y: shedY + Math.random() * 3,
      r: radius,
      speedY: 18 + radius * 8 + Math.random() * 8,
      driftX: dir * (16 + Math.random() * 14),
      swayAmp: 2 + Math.random() * 4,
      swayFreq: 1.0 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.55 + Math.random() * 0.35,
      soft: radius > 1.35 || Math.random() < 0.45,
      ephemeral: true,
      skipDepositUntilY: rect.bottom + 10
    });
  }
}

function depositSnowAt(bank, normX, amount) {
  const cols = bank.heights.length;
  const center = Math.round(normX * (cols - 1));
  const spread = 3;
  const cap = bank.isMenu ? 8.0 : 10.5;
  for (let offset = -spread; offset <= spread; offset += 1) {
    const idx = center + offset;
    if (idx <= 1 || idx >= cols - 2) continue;
    const falloff = 1 - Math.abs(offset) / (spread + 1);
    const maxAllowed = Math.min(cap, bank.target[idx] + 1.6);
    bank.heights[idx] = Math.min(maxAllowed, bank.heights[idx] + amount * falloff);
  }
}

function updateSnowBank(bank, dt) {
  bank.progress = Math.min(1, bank.progress + dt / 14);
  const cols = bank.heights.length;
  const blend = Math.min(1, dt * 1.4);
  for (let i = 0; i < cols; i += 1) {
    const baseTarget = bank.target[i] * bank.progress;
    if (bank.heights[i] < baseTarget) {
      bank.heights[i] += (baseTarget - bank.heights[i]) * blend;
    }
  }
  for (let i = 1; i < cols - 1; i += 1) {
    bank.heights[i] = bank.heights[i] * 0.92 + (bank.heights[i - 1] + bank.heights[i + 1]) * 0.04;
  }
}

function drawSnowBank(bank) {
  const { ctx, width: w, height: h, heights, progress } = bank;
  const cols = heights.length;
  const step = w / (cols - 1);

  ctx.clearRect(0, 0, w, h);
  if (progress < 0.01) return;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h - heights[0]);
  for (let i = 0; i < cols - 1; i += 1) {
    const x1 = i * step;
    const y1 = h - heights[i];
    const x2 = (i + 1) * step;
    const y2 = h - heights[i + 1];
    ctx.quadraticCurveTo(x1, y1, (x1 + x2) * 0.5, (y1 + y2) * 0.5);
  }
  ctx.lineTo(w, h - heights[cols - 1]);
  ctx.lineTo(w, h);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, h - 10, 0, h);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
  grad.addColorStop(0.65, "rgba(235, 247, 255, 0.92)");
  grad.addColorStop(1, "rgba(210, 236, 255, 0.88)");
  ctx.shadowColor = "rgba(210, 240, 255, 0.55)";
  ctx.shadowBlur = 4;
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}
