// src/services/authService.js
import apiClient from "./apiClient";

export const authService = {
  register: (payload) => apiClient.post("/auth/register", payload),
  login: (credentials) => apiClient.post("/auth/login", credentials),
  logout: () => apiClient.post("/auth/logout"),
  me: () => apiClient.get("/auth/me"),
};