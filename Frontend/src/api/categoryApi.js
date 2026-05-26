import { API_BASE_URL } from "../config/env.js";

const categoryCache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000;

export async function fetchCategoryTree() {
  const url = `${API_BASE_URL}/categories/tree`;
  const cached = categoryCache.get(url);
  if (cached && cached.expiresAt > Date.now()) return cached.data;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch category tree");
  }

  const data = await response.json();
  categoryCache.set(url, { data, expiresAt: Date.now() + CACHE_TTL_MS });
  return data;
}
