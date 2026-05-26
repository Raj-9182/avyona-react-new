import { API_BASE_URL } from "../config/env.js";

const settingsCache = new Map();
const CACHE_TTL_MS = 0;

async function fetchCachedJson(url, errorMessage) {
  const cached = settingsCache.get(url);
  if (cached && cached.expiresAt > Date.now()) return cached.data;

  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(errorMessage);
  }

  const data = await response.json();
  settingsCache.set(url, { data, expiresAt: Date.now() + CACHE_TTL_MS });
  return data;
}

export async function fetchPublicSettings() {
  return fetchCachedJson(`${API_BASE_URL}/settings/public`, "Unable to fetch public settings");
}

export async function fetchGeneralSettings() {
  return fetchCachedJson(`${API_BASE_URL}/settings/general`, "Unable to fetch general settings");
}

export async function fetchPublicBrowseCategoriesSettings() {
  return fetchCachedJson(`${API_BASE_URL}/settings/public/homepage/browse-categories`, "Unable to fetch Browse Categories settings");
}
