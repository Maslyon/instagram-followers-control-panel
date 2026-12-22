(() => {
  "use strict";

  const { DEFAULT_TIMINGS, TIMING_FIELDS, PROFILES, detectProfile } = window.MaslyonConfig;

  const CONFIRM_ACCEPTED = ["sil", "delete", "löschen", "loschen", "supprimer", "borrar", "删除", "удалить"];

  const TEXT = {
    tr: {
      pageSub: "Ayarlar, geçmiş kayıtlar ve veri yönetimi",
      accountH: "Hesap",
      accountNote: "Hangi hesabın kayıtlarını göreceğini buradan seç: kendi hesapların veya kullanıcı adıyla taradığın hesaplar. Kayıtlar hesaplar arasında karışmaz.",
      groupMine: "Benim hesaplarım",
      groupOthers: "Diğer hesaplar",
      accountLabel: "Görüntülenen hesap",
      speedH: "Tarama ve takip bırakma hızı",
      speedNote: "Hızlı profiller daha çabuk biter ama Instagram'ın hesabını geçici olarak kısıtlama ihtimalini artırır. Emin değilsen Dengeli'de kal.",
      profileSafe: "Güvenli", profileSafeDesc: "En yavaş, en az riskli",
      profileBalanced: "Dengeli", profileBalancedDesc: "Önerilen",
      profileFast: "Hızlı", profileFastDesc: "Daha hızlı, daha riskli",
      profileCustom: "Özel ayar kullanılıyor",
      advanced: "Gelişmiş süreler (ms)",
      restoreDefaults: "Varsayılana dön",
      labelUnfollowMaxPerRun: "Tur başına en fazla takip bırakma",
      langH: "Dil",
      langNote: "Panelin, açılır pencerenin ve bu sayfanın dili.",
      langLabel: "Arayüz dili",
      histH: "Geçmiş kayıtlar",
      histNote: "Her tarama tarihli bir kayıt olarak saklanır. Karşılaştırmalar ve grafikler bu kayıtlardan üretilir.",
      colAction: "İşlem",
      dataH: "Veriler",
      dataNote: "Kayıtlarını JSON olarak dışa aktarabilir, daha önce aldığın dosyaları geri yükleyebilir veya her şeyi silebilirsin.",
      exportBtn: "JSON olarak dışa aktar",
      importBtn: "JSON içe aktar",
      dangerTitle: "Tüm verileri sil",
      dangerNote: "Bu işlem geri alınamaz. Devam etmek için kutuya {word} yaz ve butona bas.",
      clearBtn: "Verileri sil",
      clearAria: "Silme onayı",
      privH: "Gizlilik",
      priv1: "Bu eklentinin topladığı her şey tarayıcında, kendi cihazında kalır. Takip listeleri, takipçi listeleri ve tarama kayıtları yalnızca bu tarayıcı profilinin yerel deposunda tutulur.",
      priv2: "Hiçbir veri hiçbir sunucuya yüklenmez. Analiz, ölçümleme, izleme veya kullanım istatistiği yoktur. Reklam ağı, harici yazı tipi, harici betik veya CDN bağlantısı kullanılmaz.",
      priv3: "Eklentinin yaptığı tek ağ isteği instagram.com adresinedir ve bu istekler tarayıcında zaten açık olan Instagram oturumunla yapılır. Şifren istenmez, saklanmaz ve görülmez.",
      priv4: "Verilerini istediğin an bu sayfadan dışa aktarabilir ya da kalıcı olarak silebilirsin. Eklentiyi kaldırdığında saklanan kayıtlar da tarayıcıyla birlikte silinir.",
      confirmWord: "SİL",
      unknown: "—",
      noAccounts: "Henüz taranmış bir hesap yok. Instagram'ı aç ve panelden bir tarama başlat.",
      loadFailed: "Veriler okunamadı: {msg}",
      settingsSaved: "Ayarlar kaydedildi.",
      settingsFailed: "Ayarlar kaydedilemedi: {msg}",
      invalidNumber: "{label} için geçerli bir sayı gir; değer kaydedilmedi.",
      clampedValue: "{label} {min} - {max} aralığına çekildi.",
      defaultsRestored: "Varsayılan hız ayarları geri yüklendi.",
      languageSaved: "Dil ayarı kaydedildi.",
      historyEmpty: "Bu hesap için kayıt yok.",
      historyFailed: "Geçmiş okunamadı: {msg}",
      deleteRow: "Sil",
      deleteAsk: "{date} tarihli kayıt silinsin mi?",
      deleted: "{date} tarihli kayıt silindi.",
      deleteFailed: "Kayıt silinemedi: {msg}",
      exported: "Yedek dosyası indirildi.",
      exportFailed: "Yedek oluşturulamadı: {msg}",
      importNoFile: "Önce bir yedek dosyası seç.",
      imported: "{imported} kayıt alındı, {skipped} kayıt atlandı.",
      importFailed: "Dosya alınamadı: {msg}",
      clearNeedsWord: "Silmek için kutuya {word} yaz.",
      cleared: "{count} kayıt silindi.",
      clearFailed: "Veriler silinemedi: {msg}",
      colDate: "Tarih",
      colFollowers: "Takipçi",
      colFollowing: "Takip",
      labelScanDelayMin: "Min tarama gecikmesi",
      labelScanDelayMax: "Maks tarama gecikmesi",
      labelScanPauseEveryPages: "Her N sayfada uzun mola",
      labelScanPauseMs: "Uzun mola süresi",
      labelUnfollowDelayMin: "Min takip bırakma gecikmesi",
      labelUnfollowDelayMax: "Maks takip bırakma gecikmesi",
      labelUnfollowPauseEvery: "Her N takip bırakmada mola",
      labelUnfollowPauseMs: "Mola süresi",
      importHintNoAccount: "Henüz taranmış bir hesap yok. Eski sürümden kalan maslyon_following_*.json dosyaları hangi hesaba ait olduklarını yazmaz; bu yüzden önce Instagram'ı açıp panelden bir tarama çalıştır. Tarama bittikten sonra bu dosyaları buradan içe aktarabilirsin. Bu eklentiden aldığın yedek dosyaları hesap bilgisini taşır ve şimdi de yüklenebilir.",
      err_unknown: "Beklenmeyen bir hata oluştu.",
      err_account_required: "İşlem için bir hesap seçilmedi.",
      err_date_required: "Kayıt tarihi geçersiz.",
      err_db_blocked: "Yerel veritabanı başka bir pencere tarafından kilitlenmiş. Diğer Instagram sekmelerini kapatıp tekrar dene.",
      err_db_aborted: "Yerel veritabanı işlemi yarıda kesildi. Tekrar dene.",
      err_import_empty: "Bu dosyada tarama kaydı bulunamadı.",
      err_account_unresolved: "Bu dosya hangi hesaba ait olduğunu yazmıyor. Üstteki listeden hedef hesabı seç ve tekrar dene; hiç hesabın yoksa önce panelden bir tarama çalıştır.",
      err_tab_required: "İşlem yapılacak sekme bulunamadı.",
      err_unknown_message: "Bu istek arka plan servisi tarafından tanınmadı.",
      err_bad_json: "Dosya geçerli bir JSON değil.",
      err_messaging_unavailable: "Eklenti mesajlaşması bu sayfada kullanılamıyor.",
      err_worker_unreachable: "Arka plan servisine ulaşılamadı. Sayfayı yenileyip tekrar dene.",
      err_empty_response: "Arka plan servisi boş yanıt döndü. Tekrar dene.",
      err_request_failed: "İstek tamamlanamadı. Tekrar dene."
    },
    en: {
      pageSub: "Settings, history and data management",
      accountH: "Account",
      accountNote: "Pick whose saved scans to view here: your own accounts or accounts you scanned by username. Records never mix between accounts.",
      groupMine: "My accounts",
      groupOthers: "Other accounts",
      accountLabel: "Account shown",
      speedH: "Scan and unfollow speed",
      speedNote: "Faster profiles finish sooner but make Instagram more likely to temporarily limit your account. If unsure, stay on Balanced.",
      profileSafe: "Safe", profileSafeDesc: "Slowest, lowest risk",
      profileBalanced: "Balanced", profileBalancedDesc: "Recommended",
      profileFast: "Fast", profileFastDesc: "Quicker, higher risk",
      profileCustom: "Custom values in use",
      advanced: "Advanced timings (ms)",
      restoreDefaults: "Restore defaults",
      labelUnfollowMaxPerRun: "Max unfollows per run",
      langH: "Language",
      langNote: "Language of the panel, the popup and this page.",
      langLabel: "Interface language",
      histH: "History",
      histNote: "Every scan is stored as a dated record. Comparisons and charts are built from these records.",
      colAction: "Action",
      dataH: "Data",
      dataNote: "Export your records as JSON, restore files you exported earlier, or delete everything.",
      exportBtn: "Export as JSON",
      importBtn: "Import JSON",
      dangerTitle: "Delete all data",
      dangerNote: "This cannot be undone. To continue, type {word} in the box and press the button.",
      clearBtn: "Delete data",
      clearAria: "Deletion confirmation",
      privH: "Privacy",
      priv1: "Everything this extension collects stays in your browser, on your device. Following lists, follower lists and scan records live only in this browser profile's local storage.",
      priv2: "No data is uploaded to any server. There is no analytics, tracking or usage statistics. No ad network, external font, external script or CDN is used.",
      priv3: "The only network requests the extension makes go to instagram.com, using the Instagram session already open in your browser. Your password is never asked for, stored or seen.",
      priv4: "You can export or permanently delete your data from this page at any time. Removing the extension also removes the stored records with the browser.",
      confirmWord: "DELETE",
      unknown: "—",
      noAccounts: "No scanned account yet. Open Instagram and run a scan from the panel.",
      loadFailed: "Could not read stored data: {msg}",
      settingsSaved: "Settings saved.",
      settingsFailed: "Settings could not be saved: {msg}",
      invalidNumber: "Enter a valid number for {label}; the value was not saved.",
      clampedValue: "{label} was adjusted to the {min} - {max} range.",
      defaultsRestored: "Default pacing values restored.",
      languageSaved: "Language setting saved.",
      historyEmpty: "No snapshots for this account.",
      historyFailed: "History could not be read: {msg}",
      deleteRow: "Delete",
      deleteAsk: "Delete the snapshot from {date}?",
      deleted: "Snapshot from {date} deleted.",
      deleteFailed: "Snapshot could not be deleted: {msg}",
      exported: "Backup file downloaded.",
      exportFailed: "Backup could not be created: {msg}",
      importNoFile: "Choose a backup file first.",
      imported: "{imported} snapshots imported, {skipped} skipped.",
      importFailed: "File could not be imported: {msg}",
      clearNeedsWord: "Type {word} in the box to clear the data.",
      cleared: "{count} records deleted.",
      clearFailed: "Data could not be cleared: {msg}",
      colDate: "Date",
      colFollowers: "Followers",
      colFollowing: "Following",
      labelScanDelayMin: "Min scan delay",
      labelScanDelayMax: "Max scan delay",
      labelScanPauseEveryPages: "Long pause every N pages",
      labelScanPauseMs: "Long pause length",
      labelUnfollowDelayMin: "Min unfollow delay",
      labelUnfollowDelayMax: "Max unfollow delay",
      labelUnfollowPauseEvery: "Cooldown every N unfollows",
      labelUnfollowPauseMs: "Cooldown length",
      importHintNoAccount: "No scanned account yet. The older maslyon_following_*.json files do not record which account they came from, so run one scan from the panel on Instagram first. After that scan you can import those files here. Backup files exported by this extension already carry the account and can be restored right now.",
      err_unknown: "Something unexpected went wrong.",
      err_account_required: "No account was selected for this action.",
      err_date_required: "The snapshot date is not valid.",
      err_db_blocked: "The local database is locked by another window. Close the other Instagram tabs and try again.",
      err_db_aborted: "The local database transaction was interrupted. Try again.",
      err_import_empty: "No snapshots were found in this file.",
      err_account_unresolved: "This file does not say which account it belongs to. Pick the target account in the list above and try again; if you have no account yet, run a scan from the panel first.",
      err_tab_required: "No tab was found for this action.",
      err_unknown_message: "The background service did not recognise this request.",
      err_bad_json: "The file is not valid JSON.",
      err_messaging_unavailable: "Extension messaging is not available on this page.",
      err_worker_unreachable: "The background service could not be reached. Reload the page and try again.",
      err_empty_response: "The background service returned an empty response. Try again.",
      err_request_failed: "The request did not complete. Try again."
    }
  };

  globalThis.MaslyonConfig.mergeLangs(TEXT, "options");
  const { normalizeLanguage, localeFor } = globalThis.MaslyonConfig;

  let language = "en";
  let settings = { timings: { ...DEFAULT_TIMINGS }, language: "en" };
  let accounts = [];
  let currentAccountId = "";

  const dom = {};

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

  function t(key, vars) {
    const dict = TEXT[language] || TEXT.en;
    const template = dict[key] ?? TEXT.en[key] ?? key;
    if (!vars) return template;
    return template.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
  }

  function applyStaticText() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    document.querySelectorAll("[data-i18n-word]").forEach((el) => {
      const parts = t(el.getAttribute("data-i18n-word")).split("{word}");
      el.textContent = "";
      el.append(parts[0] || "");
      const strong = document.createElement("strong");
      strong.setAttribute("data-confirm-word", "");
      strong.textContent = t("confirmWord");
      el.append(strong, parts[1] || "");
    });
    if (dom.confirmWord !== undefined) dom.confirmWord = document.querySelector("[data-confirm-word]");
    if (dom.clearInput) dom.clearInput.setAttribute("placeholder", t("confirmWord"));
    renderProfile();
  }

  function renderProfile() {
    const current = detectProfile(settings.timings);
    document.querySelectorAll("[data-profile]").forEach((btn) => {
      const on = btn.getAttribute("data-profile") === current;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    const custom = document.querySelector("[data-profile-custom]");
    if (custom) custom.hidden = current !== "custom";
  }

  async function applyProfile(name) {
    const preset = PROFILES[name];
    if (!preset) return;
    settings.timings = { ...settings.timings, ...preset };
    fillTimingInputs();
    renderProfile();
    await saveTimings();
  }

  function fieldLabel(key) {
    return t("label" + key.charAt(0).toUpperCase() + key.slice(1));
  }

  function errorCode(error) {
    if (!error) return "unknown";
    if (typeof error === "string") return error;
    if (error.code) return String(error.code);
    return error.message ? String(error.message) : String(error);
  }

  function errorText(error) {
    const code = errorCode(error);
    const dict = TEXT[language] || TEXT.en;
    const key = "err_" + code;
    if (dict[key]) return dict[key];
    if (TEXT.en[key]) return TEXT.en[key];
    return t("err_unknown");
  }

  function errorDetail(error) {
    const code = errorCode(error);
    const dict = TEXT[language] || TEXT.en;
    return dict["err_" + code] || TEXT.en["err_" + code] ? "" : code;
  }

  function locale() {
    return localeFor(language);
  }

  function formatNumber(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) return t("unknown");
    return value.toLocaleString(locale());
  }

  function todayStr() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  function pick(selectors) {
    for (const selector of selectors) {
      const el = document.querySelector(selector);
      if (el) return el;
    }
    return null;
  }

  function pickAll(selectors) {
    for (const selector of selectors) {
      const list = document.querySelectorAll(selector);
      if (list.length) return Array.from(list);
    }
    return [];
  }

  function timingInput(key) {
    return pick([
      `[data-setting="${key}"]`,
      `[data-timing="${key}"]`,
      `#${key}`,
      `[name="${key}"]`
    ]);
  }

  function status(message, tone, detail) {
    const node = dom.status;
    if (!node) return;
    node.textContent = message;
    node.setAttribute("data-tone", tone || "info");
    if (detail) node.setAttribute("title", detail);
    else node.removeAttribute("title");
    node.removeAttribute("hidden");
  }

  function statusError(key, error, vars) {
    const fields = Object.assign({ msg: errorText(error) }, vars || {});
    status(t(key, fields), "error", errorDetail(error));
  }

  function cacheDom() {
    dom.status = pick(["[data-status]"]);
    dom.accountSelect = pick([
      "[data-account-select]",
      "select[data-account]",
      "[data-accounts]",
      "#accountSelect",
      "#account",
      "select[name='account']"
    ]);
    dom.accountPicker = pick(["[data-account-picker]"]);
    dom.languageSelect = pick([
      "[data-setting='language']",
      "[data-language]",
      "#language",
      "select[name='language']"
    ]);
    dom.historyBody = pick([
      "[data-history-body]",
      "tbody[data-history]",
      "[data-history] tbody",
      "#history tbody",
      "table tbody",
      "[data-history]"
    ]);
    dom.historyEmpty = pick(["[data-history-empty]"]);
    dom.exportButtons = pickAll(["[data-action='export']", "#export"]);
    dom.importButtons = pickAll(["[data-action='import']", "#import"]);
    dom.importFile = pick([
      "[data-import-file]",
      "input[type='file'][data-import]",
      "#importFile",
      "input[type='file']"
    ]);
    dom.importHint = pick(["[data-import-hint]"]);
    dom.clearButtons = pickAll(["[data-action='clear']", "#clear"]);
    dom.clearInput = pick([
      "[data-clear-confirm]",
      "[data-confirm-input]",
      "#clearConfirm",
      "input[name='confirm']"
    ]);
    dom.confirmWord = pick(["[data-confirm-word]"]);
    dom.saveButtons = pickAll(["[data-action='save']", "#save"]);
    dom.restoreButtons = pickAll([
      "[data-action='restore-defaults']",
      "[data-action='defaults']",
      "#restoreDefaults"
    ]);
  }

  function fieldRange(field) {
    return { min: field.min, max: field.max };
  }

  function fillTimingInputs() {
    TIMING_FIELDS.forEach((field) => {
      const input = timingInput(field.key);
      if (!input) return;
      input.value = String(settings.timings[field.key]);
      input.min = String(field.min);
      input.max = String(field.max);
      input.step = String(field.step);
    });
  }

  function readTimingInput(field, input) {
    const raw = String(input.value ?? "").trim();
    if (!raw) return { valid: false };
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return { valid: false };
    const rounded = Math.round(parsed);
    const range = fieldRange(field);
    const value = Math.min(Math.max(rounded, range.min), range.max);
    return { valid: true, value, adjusted: value !== rounded, min: range.min, max: range.max };
  }

  function collectTimings() {
    const next = { ...settings.timings };
    const problems = [];
    let adjusted = null;
    TIMING_FIELDS.forEach((field) => {
      const input = timingInput(field.key);
      if (!input) return;
      const result = readTimingInput(field, input);
      if (!result.valid) {
        problems.push(field);
        input.value = String(settings.timings[field.key]);
        return;
      }
      if (result.adjusted) {
        input.value = String(result.value);
        adjusted = adjusted || { key: field.key, min: result.min, max: result.max };
      }
      next[field.key] = result.value;
    });
    return { next, problems, adjusted };
  }

  async function saveTimings() {
    const { next, problems, adjusted } = collectTimings();
    if (problems.length) {
      status(t("invalidNumber", { label: fieldLabel(problems[0].key) }), "error");
    }
    try {
      const stored = await send("settings.set", { timings: next });
      if (stored && stored.timings) settings = stored;
      else settings.timings = next;
    } catch (error) {
      statusError("settingsFailed", error);
      return;
    }
    if (problems.length) return;
    if (adjusted) {
      status(t("clampedValue", { label: fieldLabel(adjusted.key), min: adjusted.min, max: adjusted.max }), "warn");
      return;
    }
    status(t("settingsSaved"), "ok");
  }

  async function restoreDefaults() {
    settings.timings = { ...DEFAULT_TIMINGS };
    fillTimingInputs();
    try {
      const stored = await send("settings.set", { timings: { ...DEFAULT_TIMINGS } });
      if (stored && stored.timings) settings = stored;
      renderProfile();
      status(t("defaultsRestored"), "ok");
    } catch (error) {
      statusError("settingsFailed", error);
    }
  }

  async function saveLanguage(value) {
    const next = normalizeLanguage(value);
    try {
      const stored = await send("settings.set", { language: next });
      if (stored && typeof stored === "object") settings = stored;
      else settings.language = next;
    } catch (error) {
      statusError("settingsFailed", error);
      return;
    }
    language = next;
    applyStaticText();
    status(t("languageSaved"), "ok");
    renderImportHint();
    renderAccountOptions();
    await loadHistory();
  }

  function accountLabel(account) {
    const name = account.username && account.username !== account.accountId
      ? "@" + account.username
      : account.accountId;
    return account.lastScan ? `${name} (${account.lastScan})` : String(name);
  }

  function renderAccountOptions() {
    const select = dom.accountSelect;
    if (!select || select.tagName !== "SELECT") return;
    select.innerHTML = "";
    const groups = [
      ["groupMine", accounts.filter((account) => account.self !== false)],
      ["groupOthers", accounts.filter((account) => account.self === false)]
    ];
    groups.forEach(([key, members]) => {
      if (!members.length) return;
      const group = document.createElement("optgroup");
      group.label = t(key);
      members.forEach((account) => {
        const option = document.createElement("option");
        option.value = String(account.accountId);
        option.textContent = accountLabel(account);
        group.appendChild(option);
      });
      select.appendChild(group);
    });
    if (currentAccountId) select.value = currentAccountId;
    if (dom.accountPicker) {
      if (accounts.length > 1) dom.accountPicker.removeAttribute("hidden");
      else dom.accountPicker.setAttribute("hidden", "");
    }
  }

  function renderImportHint() {
    const node = dom.importHint;
    if (!node) return;
    node.textContent = t("importHintNoAccount");
    if (accounts.length) node.setAttribute("hidden", "");
    else node.removeAttribute("hidden");
  }

  function historyRow(row) {
    const tr = document.createElement("tr");
    const cell = (value) => {
      const td = document.createElement("td");
      td.textContent = value;
      return td;
    };
    tr.appendChild(cell(String(row.date || "")));
    tr.appendChild(cell(formatNumber(row.followersCount)));
    tr.appendChild(cell(formatNumber(row.followingCount)));
    const actions = document.createElement("td");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = t("deleteRow");
    button.setAttribute("data-delete", String(row.date || ""));
    actions.appendChild(button);
    tr.appendChild(actions);
    return tr;
  }

  function renderHistory(rows) {
    const body = dom.historyBody;
    if (!body) return;
    body.textContent = "";
    const ordered = rows.slice().reverse();
    ordered.forEach((row) => body.appendChild(historyRow(row)));
    if (dom.historyEmpty) {
      if (ordered.length) dom.historyEmpty.setAttribute("hidden", "");
      else {
        dom.historyEmpty.textContent = t("historyEmpty");
        dom.historyEmpty.removeAttribute("hidden");
      }
    } else if (!ordered.length) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 4;
      td.textContent = t("historyEmpty");
      tr.appendChild(td);
      body.appendChild(tr);
    }
  }

  async function loadHistory() {
    if (!dom.historyBody) return;
    if (!currentAccountId) {
      renderHistory([]);
      return;
    }
    try {
      const rows = await send("history.list", { accountId: currentAccountId });
      renderHistory(Array.isArray(rows) ? rows : []);
    } catch (error) {
      renderHistory([]);
      statusError("historyFailed", error);
    }
  }

  async function deleteSnapshot(date) {
    if (!date || !currentAccountId) return;
    if (!window.confirm(t("deleteAsk", { date }))) return;
    try {
      await send("snapshot.delete", { accountId: currentAccountId, date });
      status(t("deleted", { date }), "ok");
      await loadHistory();
    } catch (error) {
      statusError("deleteFailed", error);
    }
  }

  async function exportData() {
    try {
      const payload = await send("data.export", { accountId: null });
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `maslyon-yedek-${todayStr()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      status(t("exported"), "ok");
    } catch (error) {
      statusError("exportFailed", error);
    }
  }

  async function importData(file) {
    if (!file) {
      status(t("importNoFile"), "warn");
      return;
    }
    let payload = null;
    try {
      payload = JSON.parse(await file.text());
    } catch {
      statusError("importFailed", "bad_json");
      return;
    }
    try {
      const result = await send("data.import", { payload, accountId: currentAccountId || null });
      status(t("imported", {
        imported: result && typeof result.imported === "number" ? result.imported : 0,
        skipped: result && typeof result.skipped === "number" ? result.skipped : 0
      }), "ok");
      await loadAccounts();
      await loadHistory();
    } catch (error) {
      if (errorCode(error) === "account_unresolved" && !accounts.length) {
        status(t("importHintNoAccount"), "warn");
        return;
      }
      statusError("importFailed", error);
    }
  }

  function normalizeWord(value) {
    return String(value || "").trim().replace(/İ/g, "i").replace(/I/g, "i").replace(/ı/g, "i").toLowerCase();
  }

  async function clearData() {
    const typed = dom.clearInput ? dom.clearInput.value : "";
    if (!CONFIRM_ACCEPTED.includes(normalizeWord(typed))) {
      status(t("clearNeedsWord", { word: t("confirmWord") }), "warn");
      if (dom.clearInput) dom.clearInput.focus();
      return;
    }
    try {
      const result = await send("data.clear", { accountId: null });
      status(t("cleared", { count: result && typeof result.cleared === "number" ? result.cleared : 0 }), "ok");
      if (dom.clearInput) dom.clearInput.value = "";
      await loadAccounts();
      await loadHistory();
    } catch (error) {
      statusError("clearFailed", error);
    }
  }

  async function loadAccounts() {
    try {
      const list = await send("accounts.list");
      accounts = Array.isArray(list) ? list : [];
    } catch (error) {
      accounts = [];
      statusError("loadFailed", error);
    }
    renderImportHint();
    if (!accounts.length) {
      currentAccountId = "";
      renderAccountOptions();
      status(t("noAccounts"), "info");
      return;
    }
    const known = accounts.some((account) => String(account.accountId) === currentAccountId);
    if (!known) {
      const own = accounts.filter((account) => account.self !== false);
      const newest = (own.length ? own : accounts)
        .slice()
        .sort((a, b) => String(b.lastScan || "").localeCompare(String(a.lastScan || "")))[0];
      currentAccountId = newest ? String(newest.accountId) : "";
    }
    renderAccountOptions();
  }

  function bindEvents() {
    if (dom.accountSelect) {
      dom.accountSelect.addEventListener("change", async (event) => {
        currentAccountId = String(event.target.value || "");
        await loadHistory();
      });
    }

    TIMING_FIELDS.forEach((field) => {
      const input = timingInput(field.key);
      if (!input) return;
      input.addEventListener("change", async () => { await saveTimings(); renderProfile(); });
    });

    document.querySelectorAll("[data-profile]").forEach((btn) => {
      btn.addEventListener("click", () => applyProfile(btn.getAttribute("data-profile")));
    });

    dom.saveButtons.forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        saveTimings();
      });
    });

    dom.restoreButtons.forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        restoreDefaults();
      });
    });

    if (dom.languageSelect) {
      dom.languageSelect.addEventListener("change", (event) => {
        saveLanguage(event.target.value);
      });
    }

    if (dom.historyBody) {
      dom.historyBody.addEventListener("click", (event) => {
        const button = event.target.closest("[data-delete]");
        if (!button) return;
        event.preventDefault();
        deleteSnapshot(button.getAttribute("data-delete"));
      });
    }

    dom.exportButtons.forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        exportData();
      });
    });

    dom.importButtons.forEach((button) => {
      if (button === dom.importFile) return;
      button.addEventListener("click", (event) => {
        event.preventDefault();
        if (dom.importFile) dom.importFile.click();
        else status(t("importNoFile"), "warn");
      });
    });

    if (dom.importFile) {
      dom.importFile.addEventListener("change", (event) => {
        const file = event.target.files && event.target.files[0];
        importData(file);
        event.target.value = "";
      });
    }

    dom.clearButtons.forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        clearData();
      });
    });
  }

  async function init() {
    cacheDom();
    document.querySelectorAll("[data-credit]").forEach((el) => { el.innerHTML = globalThis.MaslyonCredit.creditHTML(); });

    try {
      const stored = await send("settings.get");
      if (stored && typeof stored === "object") {
        settings = {
          ...stored,
          timings: { ...DEFAULT_TIMINGS, ...(stored.timings || {}) },
          language: normalizeLanguage(stored.language)
        };
      }
    } catch (error) {
      statusError("loadFailed", error);
    }
    language = normalizeLanguage(settings.language);

    fillTimingInputs();
    if (dom.languageSelect) dom.languageSelect.value = language;
    applyStaticText();

    bindEvents();
    await loadAccounts();
    await loadHistory();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
