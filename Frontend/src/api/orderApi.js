import { API_BASE_URL } from "../config/env.js";
const CUSTOMER_TOKEN_KEY = "avyonaCustomerToken";

export async function createStorefrontOrder(payload) {
  const token = typeof window !== "undefined" ? window.localStorage.getItem(CUSTOMER_TOKEN_KEY) : "";
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || "Unable to create order");
  }

  return response.json();
}

export async function trackStorefrontOrder(payload) {
  const response = await fetch(`${API_BASE_URL}/orders/track`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || "Unable to track order");
  }

  return response.json();
}
