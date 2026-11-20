(function (root) {
  "use strict";

  const PROFILES = {
    safe: {
      scanDelayMin: 600, scanDelayMax: 1200, scanPauseEveryPages: 8, scanPauseMs: 5000,
      unfollowDelayMin: 6000, unfollowDelayMax: 10000, unfollowPauseEvery: 8, unfollowPauseMs: 90000,
      unfollowMaxPerRun: 60
    },
    balanced: {
      scanDelayMin: 400, scanDelayMax: 900, scanPauseEveryPages: 10, scanPauseMs: 4000,
      unfollowDelayMin: 4000, unfollowDelayMax: 8000, unfollowPauseEvery: 10, unfollowPauseMs: 60000,
      unfollowMaxPerRun: 100
    },
    fast: {
      scanDelayMin: 250, scanDelayMax: 500, scanPauseEveryPages: 15, scanPauseMs: 2000,
      unfollowDelayMin: 2500, unfollowDelayMax: 5000, unfollowPauseEvery: 15, unfollowPauseMs: 45000,
      unfollowMaxPerRun: 150
    }
  };

  const DEFAULT_PROFILE = "balanced";
  const DEFAULT_TIMINGS = Object.assign({}, PROFILES[DEFAULT_PROFILE]);

  const TIMING_FIELDS = [
    { key: "scanDelayMin", label: "minScanDelay", min: 200, max: 60000, step: 100 },
    { key: "scanDelayMax", label: "maxScanDelay", min: 200, max: 60000, step: 100 },
    { key: "scanPauseEveryPages", label: "scanPauseEvery", min: 0, max: 100, step: 1 },
    { key: "scanPauseMs", label: "scanPauseLength", min: 0, max: 600000, step: 1000 },
    { key: "unfollowDelayMin", label: "minUnfollowDelay", min: 1000, max: 600000, step: 1000 },
    { key: "unfollowDelayMax", label: "maxUnfollowDelay", min: 1000, max: 600000, step: 1000 },
    { key: "unfollowPauseEvery", label: "unfollowPauseEvery", min: 0, max: 200, step: 1 },
    { key: "unfollowPauseMs", label: "unfollowPauseLength", min: 0, max: 3600000, step: 1000 },
    { key: "unfollowMaxPerRun", label: "unfollowMaxPerRun", min: 1, max: 500, step: 1 }
  ];

  function detectProfile(timings) {
    const t = timings || {};
    for (const name of Object.keys(PROFILES)) {
      const p = PROFILES[name];
      if (Object.keys(p).every((k) => Number(t[k]) === p[k])) return name;
    }
    return "custom";
  }

  const LANGUAGES = [
    { code: "en", name: "English", locale: "en-US" },
    { code: "tr", name: "Türkçe", locale: "tr-TR" },
    { code: "de", name: "Deutsch", locale: "de-DE" },
    { code: "fr", name: "Français", locale: "fr-FR" },
    { code: "es", name: "Español", locale: "es-ES" },
    { code: "zh", name: "中文", locale: "zh-CN" },
    { code: "ru", name: "Русский", locale: "ru-RU" }
  ];
  const DEFAULT_LANGUAGE = "en";

  function normalizeLanguage(code) {
    return LANGUAGES.some((l) => l.code === code) ? code : DEFAULT_LANGUAGE;
  }

  function localeFor(code) {
    const found = LANGUAGES.find((l) => l.code === code);
    return found ? found.locale : "en-US";
  }

  function mergeLangs(base, section) {
    const langs = root.MaslyonLangs || {};
    Object.keys(langs).forEach((code) => {
      base[code] = Object.assign({}, langs[code][section] || {});
    });
    return base;
  }

  root.MaslyonConfig = { PROFILES, DEFAULT_PROFILE, DEFAULT_TIMINGS, TIMING_FIELDS, detectProfile, LANGUAGES, DEFAULT_LANGUAGE, normalizeLanguage, localeFor, mergeLangs };
})(typeof globalThis !== "undefined" ? globalThis : this);
