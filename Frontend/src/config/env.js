const DEFAULT_API_BASE_URL = "http://localhost:4000/api/v1";

export function getApiBaseUrl() {
  const raw =
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_API_BASE_URL ||
    DEFAULT_API_BASE_URL;
  return String(raw).replace(/\/+$/, "");
}

export function getApiMediaOrigin() {
  const explicit = import.meta.env.VITE_API_MEDIA_ORIGIN;
  if (explicit) {
    return String(explicit).replace(/\/+$/, "");
  }
  return getApiBaseUrl()
    .replace(/\/api\/v\d+\/?$/i, "")
    .replace(/\/$/, "") || "http://localhost:4000";
}

export function resolveUploadUrl(url) {
  if (!url) return "";
  if (/^(data:|blob:|https?:)/i.test(url)) return url;
  if (url.startsWith("/uploads/")) return `${getApiMediaOrigin()}${url}`;
  return url;
}

export const API_BASE_URL = getApiBaseUrl();
export const API_MEDIA_ORIGIN = getApiMediaOrigin();
