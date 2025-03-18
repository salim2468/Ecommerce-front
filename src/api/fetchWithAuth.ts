import LocalStorage from "../utils/localStorage";

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

export const fetchWithAuth = async (
  url: string,
  options: FetchOptions = {}
): Promise<Response> => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const token = LocalStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const response = await fetch(`${baseUrl}/${url}`, {
    ...options,
    headers: { ...headers, ...(options.headers || {}) },
  });

  if (response.status == 401) {
    setTimeout(() => {
      window.location.href = "/login";
    }, 100);
  }

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response;
};
