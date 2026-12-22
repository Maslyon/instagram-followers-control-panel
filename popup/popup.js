(() => {
  "use strict";

  const INSTAGRAM_HOST = "www.instagram.com";
  const INSTAGRAM_HOME = "https://www.instagram.com/";

  const TEXT = {
    tr: {
      subtitle: "Instagram kontrol paneli",
      followers: "Takipçi",
      following: "Takip",
      mutual: "Karşılıklı",
      nonfollowers: "Geri takip etmeyen",
      sinceLast: "Son taramadan bu yana",
      lost: "takipten çıkan",
      gained: "yeni takipçi",
      openPanel: "Paneli aç",
      options: "Ayarlar ve veriler",
      preparing: "Panel hazırlanıyor, Instagram sayfası yenileniyor…",
      openFailed: "Panel açılamadı. Instagram sayfasını F5 ile yenileyip tekrar dene.",
      never: "Henüz tarama yok",
      unknown: "—",
      emptyTitle: "Henüz kayıtlı tarama yok",
      emptyBody: "Instagram'ı aç, paneli başlat ve ilk taramayı çalıştır. Sonuçlar burada özetlenir.",
      offlineTitle: "Arka plan servisine ulaşılamadı",
      offlineBody: "Kayıtların okunamadı; bu pencere kapanıp yeniden açılınca genelde düzelir. Sorun sürerse tarayıcıyı yeniden başlat."
    },
    en: {
      subtitle: "Instagram control panel",
      followers: "Followers",
      following: "Following",
      mutual: "Mutual",
      nonfollowers: "Not following back",
      sinceLast: "Since the last scan",
      lost: "unfollowed you",
      gained: "new followers",
      openPanel: "Open panel",
      options: "Settings and data",
      preparing: "Preparing the panel, reloading the Instagram page…",
      openFailed: "The panel could not be opened. Reload the Instagram page (F5) and try again.",
      never: "No scan yet",
      unknown: "—",
      emptyTitle: "No saved scan yet",
      emptyBody: "Open Instagram, start the panel and run your first scan. The results are summarised here.",
      offlineTitle: "The background service could not be reached",
      offlineBody: "Your records could not be read. Closing and reopening this window usually fixes it. If it keeps happening, restart the browser."
    }
  };

  const TURKISH_MAP = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" };

  globalThis.MaslyonConfig.mergeLangs(TEXT, "popup");

  const STAT_ALIASES = {
    followers: ["followers", "follower", "takipci", "takipciler"],
    following: ["following", "takip", "takipedilen", "takipettiklerin"],
    mutual: ["mutual", "mutuals", "karsilikli", "karsiliklitakip"],
    nonFollowers: ["nonfollowers", "nonfollower", "nofollowback", "geritakipetmeyen", "geritakipetmeyenler", "takipetmeyen", "takipetmeyenler"],
    fans: ["fans", "fan", "hayran", "hayranlar"]
  };

  let language = "en";

  function send(type, payload) {
    const bridge = globalThis.MaslyonProtocol;
    if (bridge && typeof bridge.send === "function") return bridge.send(type, payload);
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage(Object.assign({ type }, payload || {}), (response) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
          return;
        }
        if (!response || response.ok !== true) {
          reject(new Error(response && response.error ? String(response.error) : "request_failed"));
          return;
        }
        resolve(response.data);
      });
    });
  }

  function text(key) {
    const dict = TEXT[language] || TEXT.en;
    return dict[key] ?? TEXT.en[key] ?? "";
  }

  function locale() {
    return globalThis.MaslyonConfig.localeFor(language);
  }

  function normalizeKey(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[çğıöşüâîû]/g, (ch) => TURKISH_MAP[ch] || ch)
      .replace(/[^a-z0-9]/g, "");
  }

  function statField(rawKey) {
    const key = normalizeKey(rawKey);
    const names = Object.keys(STAT_ALIASES);
    for (const name of names) {
      if (STAT_ALIASES[name].some((alias) => normalizeKey(alias) === key)) return name;
    }
    return "";
  }

  function formatNumber(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) return text("unknown");
    return value.toLocaleString(locale());
  }

  function formatDate(value) {
    if (!value) return text("never");
    const parsed = new Date(String(value).length === 10 ? String(value) + "T00:00:00" : String(value));
    if (Number.isNaN(parsed.getTime())) return String(value);
    return parsed.toLocaleDateString(locale(), { year: "numeric", month: "long", day: "numeric" });
  }

  function fill(element, value) {
    if (!element) return;
    const target = element.querySelector("[data-value]") || element;
    target.textContent = value;
  }

  function fillAll(selector, value) {
    document.querySelectorAll(selector).forEach((el) => fill(el, value));
  }

  function setVisible(selector, visible) {
    document.querySelectorAll(selector).forEach((el) => {
      if (visible) el.removeAttribute("hidden");
      else el.setAttribute("hidden", "");
    });
  }

  function deltaText(value, sign) {
    if (typeof value !== "number" || !Number.isFinite(value)) return text("unknown");
    if (value === 0) return "0";
    return sign + formatNumber(Math.abs(value));
  }

  async function activeTab() {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    return tabs && tabs.length ? tabs[0] : null;
  }

  function isInstagramTab(tab) {
    const address = tab && (tab.url || tab.pendingUrl);
    if (!address) return false;
    try {
      const host = new URL(address).hostname;
      return host === INSTAGRAM_HOST || host.endsWith(".instagram.com") || host === "instagram.com";
    } catch {
      return false;
    }
  }

  async function activeAccountId() {
    try {
      const tab = await activeTab();
      if (!tab || !isInstagramTab(tab)) return "";
      const response = await chrome.tabs.sendMessage(tab.id, { type: "account.whoami" });
      if (response && response.ok && response.data && response.data.accountId) {
        return String(response.data.accountId);
      }
    } catch {}
    return "";
  }

  function mostRecent(accounts) {
    return accounts
      .slice()
      .sort((a, b) => String(b.lastScan || "").localeCompare(String(a.lastScan || "")))[0];
  }

  async function pickAccount(accounts) {
    const own = accounts.filter((account) => account.self !== false);
    const current = await activeAccountId();
    if (current) {
      const match = own.find((account) => String(account.accountId) === current);
      if (match) return match;
    }
    return mostRecent(own);
  }

  function renderSummary(account, summary) {
    const name = (summary && summary.username) || account.username || account.accountId || "";
    fillAll("[data-account]", name ? "@" + name : text("unknown"));
    fillAll("[data-lastscan]", formatDate((summary && summary.date) || account.lastScan));

    document.querySelectorAll("[data-stat]").forEach((el) => {
      const field = statField(el.getAttribute("data-stat"));
      if (!field) return;
      fill(el, formatNumber(summary ? summary[field] : null));
    });

    fillAll("[data-delta='lost']", deltaText(summary ? summary.lostFollowers : null, "-"));
    fillAll("[data-delta='gained']", deltaText(summary ? summary.newFollowers : null, "+"));

    setVisible("[data-empty]", false);
    setVisible("[data-loaded]", true);
  }

  function renderEmpty(reachable) {
    fillAll("[data-empty-title]", text(reachable === false ? "offlineTitle" : "emptyTitle"));
    fillAll("[data-empty-body]", text(reachable === false ? "offlineBody" : "emptyBody"));
    setVisible("[data-loaded]", false);
    setVisible("[data-empty]", true);
  }

  function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

  function showHint(key) {
    const el = document.querySelector("[data-hint]");
    if (!el) return;
    el.textContent = key ? text(key) : "";
    el.hidden = !key;
  }

  async function togglePanel(tabId) {
    try {
      const response = await chrome.runtime.sendMessage({ type: "panel.toggle", tabId });
      return Boolean(response && response.ok);
    } catch {
      return false;
    }
  }

  function reloadTab(tabId) {
    return new Promise((resolve) => {
      const done = () => { chrome.tabs.onUpdated.removeListener(onUpdated); resolve(); };
      const onUpdated = (id, info) => { if (id === tabId && info.status === "complete") done(); };
      chrome.tabs.onUpdated.addListener(onUpdated);
      chrome.tabs.reload(tabId);
      setTimeout(done, 15000);
    });
  }

  async function openPanel() {
    let tab = null;
    try { tab = await activeTab(); } catch { tab = null; }
    if (!tab || !isInstagramTab(tab)) {
      chrome.tabs.create({ url: INSTAGRAM_HOME });
      return;
    }
    let delivered = await togglePanel(tab.id);
    if (!delivered) {
      showHint("preparing");
      await reloadTab(tab.id);
      for (let i = 0; i < 8 && !delivered; i += 1) {
        await sleep(500);
        delivered = await togglePanel(tab.id);
      }
    }
    if (delivered) window.close();
    else showHint("openFailed");
  }

  function bindActions() {
    document.querySelectorAll("[data-action='open-panel']").forEach((el) => {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        openPanel();
      });
    });
    document.querySelectorAll("[data-action='options']").forEach((el) => {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        chrome.runtime.openOptionsPage();
      });
    });
  }

  function applyStaticText() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = text(el.getAttribute("data-i18n")); });
  }

  async function init() {
    bindActions();
    document.querySelectorAll("[data-credit]").forEach((el) => { el.innerHTML = globalThis.MaslyonCredit.creditHTML(); });

    let settings = null;
    let accounts = null;
    let reachable = true;
    try { settings = await send("settings.get"); } catch { settings = null; }
    language = globalThis.MaslyonConfig.normalizeLanguage(settings && settings.language);
    applyStaticText();
    try { accounts = await send("accounts.list"); } catch { reachable = false; accounts = null; }

    if (!Array.isArray(accounts) || !accounts.length) {
      renderEmpty(reachable);
      return;
    }

    const account = await pickAccount(accounts);
    if (!account || !account.accountId) {
      renderEmpty(true);
      return;
    }

    let summary = null;
    try { summary = await send("summary.get", { accountId: account.accountId }); } catch { reachable = false; summary = null; }

    if (!summary || !summary.date) {
      renderEmpty(reachable);
      return;
    }

    renderSummary(account, summary);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
