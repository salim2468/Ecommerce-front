import { useNavigate } from "react-router";
import LocalStorage from "../utils/localStorage";
import { useAppDispatch } from "../hooks/redux";
import { logoutUser } from "../features/user/user";

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

export const fetchData = async (
  url: string,
  options: FetchOptions = {}
): Promise<any> => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const token = LocalStorage.getItem("token");

  const headers = {
    // "Content-Type": "application/json",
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

export const usefetchData = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const baseUrl = import.meta.env.VITE_BASE_URL;
  const token = LocalStorage.getItem("token");

  const headers = {
    // "Content-Type": "application/json",
    'Accept': "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const fetchApi = async (url: string, options: FetchOptions = {}) => {
    const response = await fetch(`${baseUrl}/${url}`, {
      ...options,
      headers: { ...headers, ...(options.headers || {}) },
    });

    if (response.status == 401) {
      dispatch(logoutUser());
      navigate("/login", { replace: true });
    }

    if (response.status === 403) {
      navigate("/verify");
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    return data;
  };

  return { fetchApi };
};
