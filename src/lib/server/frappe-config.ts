export const DEFAULT_FRAPPE_BASE_URL = "https://admin.pcfyemen.org";

export function getFrappeConfig() {
  const baseUrl = (
    process.env.FRAPPE_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    DEFAULT_FRAPPE_BASE_URL
  ).replace(/\/$/, "");

  const authToken = process.env.FRAPPE_AUTH_TOKEN?.trim() || undefined;
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (authToken) {
    headers.Authorization = authToken;
  }

  return { baseUrl, authToken, headers };
}
