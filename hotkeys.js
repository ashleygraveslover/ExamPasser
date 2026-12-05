globalThis.examPasserHotkeys ??= (() => {
  const defaults = Object.freeze({
    toggleAnswers: "X",
    opacityDown: "C",
    opacityUp: "V",
    analyze: "Z",
    uninstall: "M"
  });
  const actions = Object.keys(defaults);
  const storageKeys = ["overlayHotkeys", ...actions.map(storageKey)];
  const keyByCode = {
    BracketLeft: "[",
    BracketRight: "]",
    Backslash: "\\",
    Semicolon: ";",
    Quote: "'",
    Comma: ",",
    Period: ".",
    Slash: "/",
    Minus: "-",
    Equal: "=",
    Backquote: "`",
    Space: "Space",
    ArrowUp: "Up",
    ArrowDown: "Down",
    ArrowLeft: "Left",
    ArrowRight: "Right"
  };
  const ignoredKeys = new Set(["Control", "Alt", "Shift", "Meta", "AltGraph", "Dead", "Process", "Unidentified"]);

  function storageKey(action) {
    return `hotkey:${action}`;
  }

  async function watchBindings(update) {
    const settings = {};
    let loaded = false;
    function publishBindings() {
      const bindings = {};
      for (const action of actions) {
        // Keep bindings saved by the earlier overlay recorder, including cleared ones.
        const value = settings[storageKey(action)] ?? settings.overlayHotkeys?.[action];
        if (typeof value === "string") bindings[action] = value;
      }
      // A newly introduced default may already be assigned to another action.
      const assigned = new Set(Object.values(bindings));
      for (const action of actions) {
        if (!Object.hasOwn(bindings, action)) {
          bindings[action] = assigned.has(defaults[action]) ? "" : defaults[action];
        }
      }
      update(bindings);
    }
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "local") return;
      const changedKeys = storageKeys.filter((key) => Object.hasOwn(changes, key));
      for (const key of changedKeys) settings[key] = changes[key].newValue;
      if (loaded && changedKeys.length) publishBindings();
    });
    const saved = await chrome.storage.local.get(storageKeys);
    Object.assign(settings, { ...saved, ...settings });
    loaded = true;
    publishBindings();
  }

  function saveBindings(bindings) {
    // Separate settings allow independent edits without replacing another row's binding.
    const settings = Object.fromEntries(Object.entries(bindings).map(([action, value]) => [storageKey(action), value]));
    return chrome.storage.local.set(settings);
  }

  function getKeyCombination(event) {
    if (!event.key || event.isComposing || event.getModifierState("AltGraph") || ignoredKeys.has(event.key)) return "";
    const { code, key } = event;
    let mainKey = keyByCode[code] ?? (key.length === 1 ? key.toUpperCase() : key);
    if (/^Key[A-Z]$/.test(code)) mainKey = code.slice(3);
    if (/^Digit[0-9]$/.test(code)) mainKey = code.slice(5);
    if (mainKey === "+") mainKey = "Plus";

    const parts = [];
    if (event.ctrlKey) parts.push("Ctrl");
    if (event.altKey) parts.push("Alt");
    if (event.shiftKey) parts.push("Shift");
    if (event.metaKey) parts.push("Meta");
    return [...parts, mainKey].join("+");
  }

  function handleKeydown(event, bindings, { toggleAnswers, changeOpacity }, selfUninstallEnabled) {
    // A page can dispatch its own keyboard events. Only real key presses may run shortcuts.
    if (!event.isTrusted || !bindings) return;
    const combination = getKeyCombination(event);
    if (!combination) return;
    const action = actions.find((name) => bindings[name] === combination);
    if (!action || (action === "uninstall" && !selfUninstallEnabled)) return;

    if (!event.ctrlKey && !event.altKey && !event.metaKey && !/^F\d{1,2}$/.test(event.key)) {
      const target = event.composedPath()[0];
      if (target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName)) return;
      if (target?.tagName === "BUTTON" && /^(?:Shift\+)?(?:Enter|Space)$/.test(combination)) return;
    }

    event.preventDefault();
    event.stopPropagation();
    if (action === "opacityDown" || action === "opacityUp") {
      changeOpacity(action === "opacityDown" ? -0.1 : 0.1);
    } else if (!event.repeat) {
      if (action === "toggleAnswers") toggleAnswers();
      else {
        const type = action === "analyze" ? "trigger-analyze" : "trigger-uninstall";
        void chrome.runtime.sendMessage({ type }).catch(() => {});
      }
    }
  }

  return { defaults, watchBindings, saveBindings, getKeyCombination, handleKeydown };
})();
