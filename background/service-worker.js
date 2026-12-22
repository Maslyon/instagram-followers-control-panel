"use strict";

importScripts(chrome.runtime.getURL("lib/config.js"), chrome.runtime.getURL("lib/analytics.js"));

const analytics = globalThis.MaslyonAnalytics;

const DB_NAME = "maslyon_panel";
const DB_VERSION = 1;
const SNAPSHOT_STORE = "snapshots";
const ACCOUNT_STORE = "accounts";
const SETTINGS_KEY = "settings";
const EXPORT_PRODUCT = "Maslyon Instagram Control Panel";
const EXPORT_VERSION = 2;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const COLLAPSE_RATIO = 0.6;
const COLLAPSE_MIN_BASELINE = 20;

const DEFAULT_TIMINGS = globalThis.MaslyonConfig.DEFAULT_TIMINGS;

const DEFAULT_SETTINGS = {
  language: "en",
  langVersion: 2,
  timings: DEFAULT_TIMINGS,
  filters: { verified: true, private: true, noAvatar: true, showHidden: false },
  hidden: [],
  panelPos: null,
  panelSize: null,
  minimized: false,
  activeAccountId: null
};

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function failure(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}

function errorText(error) {
  if (!error) return "unknown_error";
  if (typeof error === "string") return error;
  if (error.code) return String(error.code);
  if (error.message) return String(error.message);
  return String(error);
}

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
}

function mergeSettings(base, patch) {
  const out = { ...base };
  if (!isPlainObject(patch)) return out;
  Object.keys(patch).forEach((key) => {
    const next = patch[key];
    const current = out[key];
    if (isPlainObject(next) && isPlainObject(current)) out[key] = { ...current, ...next };
    else out[key] = next;
  });
  return out;
}

function stripType(message) {
  const out = {};
  Object.keys(message || {}).forEach((key) => {
    if (key !== "type") out[key] = message[key];
  });
  return out;
}

function readAccountId(value) {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}

function requireAccountId(message) {
  const accountId = readAccountId(message && message.accountId);
  if (!accountId) throw failure("account_required");
  return accountId;
}

function requireDate(message) {
  const date = typeof message.date === "string" ? message.date.trim() : "";
  if (!DATE_PATTERN.test(date)) throw failure("date_required");
  return date;
}

function byDateAscending(a, b) {
  return String(a.date).localeCompare(String(b.date));
}

let databasePromise = null;

function openDatabase() {
  if (databasePromise) return databasePromise;
  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(SNAPSHOT_STORE)) {
        const store = db.createObjectStore(SNAPSHOT_STORE, { keyPath: ["accountId", "date"] });
        store.createIndex("accountId", "accountId", { unique: false });
      }
      if (!db.objectStoreNames.contains(ACCOUNT_STORE)) {
        db.createObjectStore(ACCOUNT_STORE, { keyPath: "accountId" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(failure("db_blocked"));
  }).catch((error) => {
    databasePromise = null;
    throw error;
  });
  return databasePromise;
}

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function transactionDone(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || failure("db_aborted"));
  });
}

function accountRange(accountId) {
  return IDBKeyRange.bound([accountId, ""], [accountId, "￿"]);
}

async function readSnapshots(accountId) {
  const db = await openDatabase();
  const store = db.transaction(SNAPSHOT_STORE, "readonly").objectStore(SNAPSHOT_STORE);
  const request = accountId ? store.getAll(accountRange(accountId)) : store.getAll();
  const records = (await requestToPromise(request)) || [];
  records.sort(byDateAscending);
  return records;
}

async function readLatestSnapshots(accountId, limit) {
  const db = await openDatabase();
  const store = db.transaction(SNAPSHOT_STORE, "readonly").objectStore(SNAPSHOT_STORE);
  return new Promise((resolve, reject) => {
    const found = [];
    const request = store.openCursor(accountRange(accountId), "prev");
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) {
        resolve(found);
        return;
      }
      found.push(cursor.value);
      if (found.length >= limit) {
        resolve(found);
        return;
      }
      cursor.continue();
    };
    request.onerror = () => reject(request.error);
  });
}

async function readSnapshot(accountId, date) {
  const db = await openDatabase();
  const store = db.transaction(SNAPSHOT_STORE, "readonly").objectStore(SNAPSHOT_STORE);
  return (await requestToPromise(store.get([accountId, date]))) || null;
}

async function putSnapshots(records) {
  if (!records.length) return;
  const db = await openDatabase();
  const tx = db.transaction(SNAPSHOT_STORE, "readwrite");
  const store = tx.objectStore(SNAPSHOT_STORE);
  records.forEach((record) => store.put(record));
  await transactionDone(tx);
}

async function deleteSnapshot(accountId, date) {
  const db = await openDatabase();
  const tx = db.transaction(SNAPSHOT_STORE, "readwrite");
  tx.objectStore(SNAPSHOT_STORE).delete([accountId, date]);
  await transactionDone(tx);
}

async function readSnapshotKeys(accountId) {
  const db = await openDatabase();
  const store = db.transaction(SNAPSHOT_STORE, "readonly").objectStore(SNAPSHOT_STORE);
  const request = accountId ? store.getAllKeys(accountRange(accountId)) : store.getAllKeys();
  return (await requestToPromise(request)) || [];
}

async function removeSnapshots(keys, accountId) {
  const db = await openDatabase();
  const tx = db.transaction([SNAPSHOT_STORE, ACCOUNT_STORE], "readwrite");
  const snapshotStore = tx.objectStore(SNAPSHOT_STORE);
  keys.forEach((key) => snapshotStore.delete(key));
  const accountStore = tx.objectStore(ACCOUNT_STORE);
  if (accountId) accountStore.delete(accountId);
  else accountStore.clear();
  await transactionDone(tx);
}

async function getAccount(accountId) {
  const db = await openDatabase();
  const store = db.transaction(ACCOUNT_STORE, "readonly").objectStore(ACCOUNT_STORE);
  return (await requestToPromise(store.get(accountId))) || null;
}

async function putAccount(record) {
  const db = await openDatabase();
  const tx = db.transaction(ACCOUNT_STORE, "readwrite");
  tx.objectStore(ACCOUNT_STORE).put(record);
  await transactionDone(tx);
}

async function deleteAccount(accountId) {
  const db = await openDatabase();
  const tx = db.transaction(ACCOUNT_STORE, "readwrite");
  tx.objectStore(ACCOUNT_STORE).delete(accountId);
  await transactionDone(tx);
}

async function listAccounts() {
  const db = await openDatabase();
  const store = db.transaction(ACCOUNT_STORE, "readonly").objectStore(ACCOUNT_STORE);
  const records = (await requestToPromise(store.getAll())) || [];
  records.sort((a, b) => String(b.lastScan || "").localeCompare(String(a.lastScan || "")));
  return records;
}

function readIdList(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map(readAccountId).filter(Boolean))];
}

function mergeRelation(existing, relation) {
  const incoming = relation || {};
  let self = incoming.self !== false;
  if (existing && incoming.self !== true) self = existing.self !== false;
  const trackedBy = readIdList([...readIdList(existing && existing.trackedBy), ...readIdList(incoming.trackedBy)]);
  return { self, trackedBy };
}

function followerDelta(latest, previous) {
  if (!previous || !Array.isArray(latest.followers) || !Array.isArray(previous.followers)) {
    return { newFollowers: null, lostFollowers: null };
  }
  const diff = analytics.diffLists(previous.followers, latest.followers);
  return { newFollowers: diff.gained.length, lostFollowers: diff.lost.length };
}

async function refreshAccount(accountId, username, relation) {
  const [latest, previous] = await readLatestSnapshots(accountId, 2);
  if (!latest) {
    await deleteAccount(accountId);
    return null;
  }
  const existing = await getAccount(accountId);
  const record = {
    ...mergeRelation(existing, relation),
    ...followerDelta(latest, previous),
    accountId,
    username: username || latest.username || (existing && existing.username) || "",
    lastScan: latest.date,
    followingCount: latest.followingCount,
    followersCount: latest.followersCount === undefined ? null : latest.followersCount
  };
  await putAccount(record);
  return record;
}

async function readSettings() {
  const stored = await chrome.storage.local.get(SETTINGS_KEY);
  const saved = stored ? stored[SETTINGS_KEY] : null;
  const merged = mergeSettings(cloneDefaults(), saved);
  if (saved && saved.langVersion !== 2) {
    merged.language = "en";
    merged.langVersion = 2;
    await chrome.storage.local.set({ [SETTINGS_KEY]: merged });
  }
  return merged;
}

async function writeSettings(settings) {
  await chrome.storage.local.set({ [SETTINGS_KEY]: settings });
  return settings;
}

function toHistoryRow(record) {
  return {
    date: record.date,
    followingCount: record.followingCount,
    followersCount: record.followersCount === undefined ? null : record.followersCount
  };
}

function toFullSnapshot(record) {
  return {
    accountId: record.accountId,
    username: record.username || "",
    date: record.date,
    version: record.version,
    savedAt: record.savedAt || "",
    following: record.following || [],
    followers: record.followers || null,
    followingCount: record.followingCount,
    followersCount: record.followersCount === undefined ? null : record.followersCount
  };
}

function toExportSnapshot(record) {
  return {
    accountId: record.accountId,
    username: record.username || "",
    version: record.version,
    date: record.date,
    savedAt: record.savedAt || "",
    counts: {
      following: record.followingCount,
      followers: record.followersCount === undefined ? null : record.followersCount
    },
    following: record.following || [],
    followers: record.followers || null
  };
}

function collectCandidates(payload, inheritedAccountId) {
  if (!payload) return [];
  if (Array.isArray(payload)) {
    const out = [];
    payload.forEach((item) => {
      collectCandidates(item, inheritedAccountId).forEach((entry) => out.push(entry));
    });
    return out;
  }
  if (!isPlainObject(payload)) return [];
  const scopedAccountId = readAccountId(payload.accountId) || inheritedAccountId || "";
  if (Array.isArray(payload.snapshots)) {
    return payload.snapshots
      .filter(isPlainObject)
      .map((raw) => ({ raw, accountId: scopedAccountId }));
  }
  return [{ raw: payload, accountId: scopedAccountId }];
}

function collectAccounts(payload) {
  const map = {};
  const visit = (value) => {
    if (Array.isArray(value)) {
      value.forEach(visit);
      return;
    }
    if (!isPlainObject(value)) return;
    if (!Array.isArray(value.accounts)) return;
    value.accounts.forEach((account) => {
      if (!isPlainObject(account)) return;
      const id = readAccountId(account.accountId);
      if (!id) return;
      map[id] = {
        username: typeof account.username === "string" ? account.username : "",
        relation: {
          self: typeof account.self === "boolean" ? account.self : undefined,
          trackedBy: readIdList(account.trackedBy)
        }
      };
    });
  };
  visit(payload);
  return map;
}

function followingCountOf(record) {
  if (!record) return 0;
  const count = Number(record.followingCount);
  return Number.isFinite(count) && count > 0 ? count : 0;
}

function guardBaselineCount(newestFirst, today) {
  const sameDay = newestFirst.filter((record) => record.date === today)[0] || null;
  const earlier = newestFirst.filter((record) => record.date !== today)[0] || null;
  return Math.max(followingCountOf(sameDay), followingCountOf(earlier));
}

function collapsesAgainstStoredScans(following, newestFirst, today) {
  const baseline = guardBaselineCount(newestFirst, today);
  if (baseline < COLLAPSE_MIN_BASELINE) return false;
  return following.length < baseline * COLLAPSE_RATIO;
}

function readSnapshotDate(raw) {
  const direct = typeof raw.date === "string" ? raw.date.trim() : "";
  if (DATE_PATTERN.test(direct)) return direct;
  const savedAt = typeof raw.savedAt === "string" ? raw.savedAt.slice(0, 10) : "";
  if (DATE_PATTERN.test(savedAt)) return savedAt;
  return "";
}

async function handleSettingsGet() {
  return readSettings();
}

async function handleSettingsSet(message) {
  const patch = message.patch !== undefined ? message.patch : stripType(message);
  const current = await readSettings();
  return writeSettings(mergeSettings(current, patch));
}

async function handleAccountsList() {
  const accounts = await listAccounts();
  return accounts.map((account) => ({
    accountId: account.accountId,
    username: account.username || "",
    lastScan: account.lastScan || "",
    followingCount: account.followingCount === undefined ? null : account.followingCount,
    followersCount: account.followersCount === undefined ? null : account.followersCount,
    newFollowers: typeof account.newFollowers === "number" ? account.newFollowers : null,
    lostFollowers: typeof account.lostFollowers === "number" ? account.lostFollowers : null,
    self: account.self !== false,
    trackedBy: readIdList(account.trackedBy)
  }));
}

async function handleAccountUntrack(message) {
  const accountId = requireAccountId(message);
  const viewerId = readAccountId(message.viewerId);
  const account = await getAccount(accountId);
  if (!account) return { removed: false, cleared: 0 };
  const trackedBy = readIdList(account.trackedBy).filter((id) => id !== viewerId);
  if (account.self !== false || trackedBy.length) {
    await putAccount({ ...account, trackedBy });
    return { removed: true, cleared: 0 };
  }
  const keys = await readSnapshotKeys(accountId);
  await removeSnapshots(keys, accountId);
  return { removed: true, cleared: keys.length };
}

async function handleSnapshotSave(message) {
  const accountId = requireAccountId(message);
  const username = typeof message.username === "string" ? message.username : "";
  const following = Array.isArray(message.following) ? message.following : [];
  const followers = Array.isArray(message.followers) ? message.followers : null;
  const date = analytics.todayStr();

  if (!following.length) return { date, saved: false, skipped: "empty" };

  const recent = await readLatestSnapshots(accountId, 2);
  if (collapsesAgainstStoredScans(following, recent, date)) {
    return { date, saved: false, skipped: "collapse" };
  }

  const payload = analytics.snapshotPayload(following, followers);
  const parsed = analytics.parseSnapshot(payload.date, payload);
  const record = { accountId, username, ...parsed };
  await putSnapshots([record]);
  const viewerId = readAccountId(message.viewerId);
  const other = Boolean(viewerId) && viewerId !== accountId;
  await refreshAccount(accountId, username, other ? { self: false, trackedBy: [viewerId] } : { self: true });
  return { date: record.date, saved: true, skipped: null };
}

async function handleHistoryList(message) {
  const accountId = requireAccountId(message);
  const records = await readSnapshots(accountId);
  return records.map(toHistoryRow);
}

async function handleHistoryFull(message) {
  const accountId = requireAccountId(message);
  const records = await readSnapshots(accountId);
  return records.map(toFullSnapshot);
}

async function handleHistoryGet(message) {
  const accountId = requireAccountId(message);
  const date = requireDate(message);
  const record = await readSnapshot(accountId, date);
  return record ? toFullSnapshot(record) : null;
}

async function handleSnapshotDelete(message) {
  const accountId = requireAccountId(message);
  const date = requireDate(message);
  const existing = await readSnapshot(accountId, date);
  if (!existing) return { deleted: false };
  await deleteSnapshot(accountId, date);
  await refreshAccount(accountId, "");
  return { deleted: true };
}

async function handleSummaryGet(message) {
  let accountId = readAccountId(message && message.accountId);
  if (!accountId) {
    const accounts = await listAccounts();
    const own = accounts.find((account) => account.self !== false);
    accountId = own ? own.accountId : "";
  }
  if (!accountId) return null;

  const recent = await readLatestSnapshots(accountId, 2);
  if (!recent.length) return null;

  const latest = recent[0];
  const history = recent.slice().reverse();
  const result = analytics.computeAnalytics(latest.following, latest.followers, history, latest.date);
  const account = await getAccount(accountId);
  const changes = result.changes;

  return {
    accountId,
    username: (account && account.username) || latest.username || "",
    date: latest.date,
    followers: result.followersCount,
    following: result.followingCount,
    mutual: result.followerDataAvailable ? result.mutuals.length : null,
    nonFollowers: result.followerDataAvailable ? result.nonFollowers.length : null,
    fans: result.followerDataAvailable ? result.fans.length : null,
    lostFollowers: changes && changes.lostFollowers ? changes.lostFollowers.length : null,
    newFollowers: changes && changes.newFollowers ? changes.newFollowers.length : null,
    previousDate: result.previousDate
  };
}

async function handleDataExport(message) {
  const accountId = readAccountId(message && message.accountId);
  const snapshots = await readSnapshots(accountId);
  const accounts = await handleAccountsList();
  return {
    product: EXPORT_PRODUCT,
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    accountId: accountId || null,
    accounts: accountId ? accounts.filter((account) => account.accountId === accountId) : accounts,
    snapshots: snapshots.map(toExportSnapshot)
  };
}

async function handleDataImport(message) {
  const payload = message.payload !== undefined ? message.payload : stripType(message);
  const candidates = collectCandidates(payload, "");
  if (!candidates.length) throw failure("import_empty");

  const described = collectAccounts(payload);
  const messageAccountId = readAccountId(message && message.accountId);
  const accounts = await listAccounts();
  const soleAccountId = accounts.length === 1 ? accounts[0].accountId : "";

  const prepared = [];
  let skipped = 0;

  candidates.forEach((entry) => {
    const raw = entry.raw;
    const date = readSnapshotDate(raw);
    if (!date || !Array.isArray(raw.following)) {
      skipped += 1;
      return;
    }
    const parsed = analytics.parseSnapshot(date, raw);
    if (!parsed.following.length) {
      skipped += 1;
      return;
    }
    const accountId = readAccountId(raw.accountId) || entry.accountId || messageAccountId || soleAccountId;
    if (!accountId) {
      throw failure("account_unresolved");
    }
    const username = (typeof raw.username === "string" && raw.username) || (described[accountId] && described[accountId].username) || "";
    prepared.push({ accountId, username, ...parsed });
  });

  if (!prepared.length) return { imported: 0, skipped };

  const records = [];
  for (const record of prepared) {
    const existing = await readSnapshot(record.accountId, record.date);
    if (!existing) {
      records.push(record);
    } else if (Array.isArray(existing.followers) && !record.followers) {
      skipped += 1;
    } else {
      records.push({ ...record, username: record.username || existing.username || "" });
    }
  }

  if (!records.length) return { imported: 0, skipped };

  await putSnapshots(records);

  const touched = [...new Set(records.map((record) => record.accountId))];
  for (const accountId of touched) {
    const named = records
      .filter((record) => record.accountId === accountId && record.username && record.username !== accountId)
      .sort(byDateAscending)
      .pop();
    await refreshAccount(accountId, named ? named.username : "", described[accountId] && described[accountId].relation);
  }

  return { imported: records.length, skipped };
}

async function handleDataClear(message) {
  const accountId = readAccountId(message && message.accountId);
  const keys = await readSnapshotKeys(accountId);
  await removeSnapshots(keys, accountId);
  return { cleared: keys.length };
}

async function handlePanelToggle(message) {
  const tabId = Number(message && message.tabId);
  if (!Number.isInteger(tabId) || tabId < 0) throw failure("tab_required");
  await chrome.tabs.sendMessage(tabId, { type: "panel.toggle" });
  return { delivered: true };
}

const HANDLERS = {
  "settings.get": handleSettingsGet,
  "settings.set": handleSettingsSet,
  "accounts.list": handleAccountsList,
  "account.untrack": handleAccountUntrack,
  "snapshot.save": handleSnapshotSave,
  "history.list": handleHistoryList,
  "history.full": handleHistoryFull,
  "history.get": handleHistoryGet,
  "snapshot.delete": handleSnapshotDelete,
  "summary.get": handleSummaryGet,
  "data.export": handleDataExport,
  "data.import": handleDataImport,
  "data.clear": handleDataClear,
  "panel.toggle": handlePanelToggle
};

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const type = message && message.type;
  const handler = typeof type === "string" ? HANDLERS[type] : null;
  if (!handler) {
    sendResponse({ ok: false, error: "unknown_message" });
    return false;
  }
  Promise.resolve()
    .then(() => handler(message || {}, sender))
    .then((data) => sendResponse({ ok: true, data: data === undefined ? null : data }))
    .catch((error) => sendResponse({ ok: false, error: errorText(error) }));
  return true;
});

chrome.runtime.onInstalled.addListener(() => {
  openDatabase().catch(() => {});
});

chrome.runtime.onStartup.addListener(() => {
  openDatabase().catch(() => {});
});
