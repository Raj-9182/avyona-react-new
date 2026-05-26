import { API_BASE_URL } from "../config/env.js";

export async function fetchPageSeo(path) {
  const searchParams = new URLSearchParams({ path });
  const response = await fetch(`${API_BASE_URL}/seo/page?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error("Unable to fetch page SEO");
  }

  return response.json();
}
