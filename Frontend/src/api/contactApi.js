import { API_BASE_URL } from "../config/env.js";

export async function submitContactEnquiry(payload) {
  const response = await fetch(`${API_BASE_URL}/contact-enquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || "Unable to submit contact enquiry");
  }

  return response.json();
}
