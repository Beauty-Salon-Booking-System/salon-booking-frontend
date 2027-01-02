import axios from "axios";
import { clearAuth, getToken } from "../utils/auth";

const rawBaseUrl =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "https://salon-beauty-back-end.onrender.com/api";

export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 90000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status ?? null;
    const data = error.response?.data;

    if (status === 401) {
      clearAuth();
    }

    const validationMessage =
      data?.errors && typeof data.errors === "object"
        ? Object.values(data.errors).flat()[0]
        : null;

    const normalizedError = new Error(
      validationMessage ||
        data?.message ||
        (error.request
          ? "Cannot connect to the server. Please try again."
          : "Request failed.")
    );
    normalizedError.status = status;
    normalizedError.errors = data?.errors || null;
    normalizedError.raw = data || error;

    return Promise.reject(normalizedError);
  }
);

export function unwrapApiResponse(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return payload;
  }
  if (payload.meta && Object.hasOwn(payload, "data")) return payload;
  return Object.hasOwn(payload, "data") ? payload.data : payload;
}

export function getApiList(payload, keys = []) {
  const roots = [payload, payload?.data, payload?.data?.data];
  for (const root of roots) {
    if (Array.isArray(root)) return root;
    for (const key of keys) {
      if (Array.isArray(root?.[key])) return root[key];
    }
  }
  return [];
}

export function getApiMeta(payload) {
  return payload?.meta ?? payload?.data?.meta ?? {};
}

export default api;
