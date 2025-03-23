import LocalStorage from "../utils/localStorage";

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

export const fetchData = async (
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
      window.location.href = "/login";
  }

  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
};
