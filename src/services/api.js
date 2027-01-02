import axios from "axios";

const rawBaseUrl =
  import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // ជួយទប់ cold start លើ Render free instance
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("salon_token");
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
      localStorage.removeItem("salon_token");
      localStorage.removeItem("salon_user");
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

export default api;