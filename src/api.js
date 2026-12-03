const apiBase = process.env.REACT_APP_API_BASE_URL ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost/hotel_resort_final/api"
    : "/api");

export function apiUrl(endpoint) {
  return `${apiBase.replace(/\/+$/, "")}/${endpoint}`;
}
