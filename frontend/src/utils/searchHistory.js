import { STORAGE_KEYS } from '../config/storageKeys';
import { API } from '../config/api';
import { apiDelete, apiGet, apiPost } from '../api/apiClient';

const MAX_ITEMS = 25;
export const SEARCH_HISTORY_EVENT = 'crm-search-history-local-change';

function readStore() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY) || '{}');
  } catch {
    return {};
  }
}

function writeStore(store) {
  try {
    localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(store));
  } catch {
    /* ignore storage quota errors */
  }
}

function notifyLocalChange(userId) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SEARCH_HISTORY_EVENT, { detail: { userId } }));
  }
}

function userKey(userId) {
  return userId || 'anonymous';
}

export function inferHistoryCategory(entry) {
  if (entry?.category && entry.category !== 'all') return entry.category;
  const path = String(entry?.action?.path || '');
  const kind = String(entry?.action?.kind || '');
  if (kind === 'enquiry' || path.startsWith('/enquiries') || path.startsWith('/leads') || path.startsWith('/walk-ins')) {
    return 'enquiries';
  }
  if (path.startsWith('/students')) return 'students';
  if (path.startsWith('/fees') || path.startsWith('/invoices') || path.startsWith('/payments') || path.startsWith('/accounting')) {
    return 'invoices';
  }
  if (path.startsWith('/applications') || path.startsWith('/visas')) return 'applications';
  if (kind === 'navigate' && path) return 'pages';
  return 'all';
}

function buildDedupeKey(entry) {
  if (entry?.action) {
    const a = entry.action;
    if (a.kind === 'search') return `query:${String(a.query || entry.query || '').trim().toLowerCase()}`;
    return `${entry.type === 'result' ? 'result' : 'query'}:${a.kind}:${a.path || a.id || ''}`;
  }
  return `query:${String(entry?.query || '').trim().toLowerCase()}`;
}

function normalizeEntry(entry) {
  const query = String(entry?.query || '').trim();
  const label = entry?.label ? String(entry.label).trim() : undefined;
  const subtitle = entry?.subtitle ? String(entry.subtitle).trim() : undefined;
  const type = entry?.type === 'result' ? 'result' : 'query';
  return {
    id: entry?.id || (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `sh-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`),
    query: query || label || '',
    label,
    subtitle,
    type,
    category: inferHistoryCategory(entry),
    resultCount: typeof entry?.resultCount === 'number' ? entry.resultCount : undefined,
    searchCount: typeof entry?.searchCount === 'number' ? entry.searchCount : 1,
    action: entry?.action,
    timestamp: entry?.timestamp || Date.now(),
  };
}

/** @returns {Array} */
export function getSearchHistory(userId) {
  const store = readStore();
  return Array.isArray(store[userKey(userId)]) ? store[userKey(userId)] : [];
}

export function setSearchHistoryCache(userId, entries = []) {
  const key = userKey(userId);
  const store = readStore();
  store[key] = (Array.isArray(entries) ? entries : [])
    .map(normalizeEntry)
    .filter((e) => e.query || e.label)
    .slice(0, MAX_ITEMS);
  writeStore(store);
  notifyLocalChange(userId);
  return store[key];
}

export function addSearchHistory(userId, entry) {
  const key = userKey(userId);
  const store = readStore();
  const list = Array.isArray(store[key]) ? store[key] : [];

  const normalized = normalizeEntry(entry);
  if (!normalized.query && !normalized.label) return list;

  const dedupeKey = buildDedupeKey(normalized);
  const existingMatch = list.find((item) => buildDedupeKey(item) === dedupeKey);
  if (existingMatch && !entry.searchCount) {
    normalized.searchCount = Number(existingMatch.searchCount || 1) + 1;
  }

  const filtered = list.filter((item) => buildDedupeKey(item) !== dedupeKey);
  const next = [normalized, ...filtered].slice(0, MAX_ITEMS);
  store[key] = next;
  writeStore(store);
  notifyLocalChange(userId);
  return next;
}

export function removeSearchHistoryItem(userId, id) {
  const key = userKey(userId);
  const store = readStore();
  store[key] = (store[key] || []).filter((item) => item.id !== id);
  writeStore(store);
  notifyLocalChange(userId);
  return store[key];
}

export function clearSearchHistory(userId) {
  const key = userKey(userId);
  const store = readStore();
  store[key] = [];
  writeStore(store);
  notifyLocalChange(userId);
}

/** Sync search history from backend database */
export async function syncSearchHistoryFromServer(userId) {
  if (!userId) return getSearchHistory(userId);
  try {
    const res = await apiGet(API.SEARCH_HISTORY);
    if (Array.isArray(res?.data)) {
      return setSearchHistoryCache(userId, res.data);
    }
  } catch {
    /* keep cached local history when offline or restricted */
  }
  return getSearchHistory(userId);
}

/** Record search history optimistically and persist in real time on backend */
export async function recordSearchHistoryEntry(userId, entry) {
  const optimisticList = addSearchHistory(userId, entry);
  if (!userId) return optimisticList;
  try {
    const res = await apiPost(API.SEARCH_HISTORY, {
      query: entry.query,
      label: entry.label,
      subtitle: entry.subtitle,
      type: entry.type || 'query',
      category: inferHistoryCategory(entry),
      resultCount: entry.resultCount,
      action: entry.action,
    });
    if (res?.data?.id) {
      return addSearchHistory(userId, res.data);
    }
  } catch {
    /* keep optimistic entry on transient network error */
  }
  return optimisticList;
}

/** Delete one search history entry locally + remotely */
export async function deleteSearchHistoryEntry(userId, id) {
  const list = removeSearchHistoryItem(userId, id);
  if (!userId || !id) return list;
  try {
    await apiDelete(API.SEARCH_HISTORY_ITEM(id));
  } catch {
    /* ignore if local-only entry */
  }
  return list;
}

/** Clear all search history locally + remotely */
export async function clearAllSearchHistory(userId) {
  clearSearchHistory(userId);
  if (!userId) return;
  try {
    await apiDelete(API.SEARCH_HISTORY);
  } catch {
    /* ignore transient failure */
  }
}

/** History items matching query text */
export function filterSearchHistory(userId, query) {
  const q = query?.trim().toLowerCase();
  if (!q) return getSearchHistory(userId);
  return getSearchHistory(userId).filter(
    (item) =>
      item.query.toLowerCase().includes(q)
      || item.label?.toLowerCase().includes(q)
      || item.subtitle?.toLowerCase().includes(q),
  );
}

/** Most frequent queries for "trending" section (2+ searches) */
export function getTrendingQueries(userId, limit = 4) {
  const history = getSearchHistory(userId).filter((h) => h.query);
  const map = new Map();
  history.forEach((h) => {
    const raw = (h.type === 'query' ? h.query : (h.query || h.label || '')).trim();
    if (!raw || raw.length < 2) return;
    const key = raw.toLowerCase();
    const prev = map.get(key) || { query: raw, count: 0 };
    const weight = Number(h.searchCount || 1);
    map.set(key, {
      query: prev.query.length >= raw.length ? prev.query : raw,
      count: Math.max(prev.count, weight) + (prev.count > 0 ? 1 : 0),
    });
  });

  return [...map.values()]
    .filter((item) => item.count >= 2)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function formatHistoryAge(timestamp) {
  const diff = Math.max(0, Date.now() - Number(timestamp || Date.now()));
  const secs = Math.floor(diff / 1000);
  if (secs < 45) return 'Just now';
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}
