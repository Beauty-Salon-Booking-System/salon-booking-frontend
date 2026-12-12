// src/services/customerService.js
import apiClient from "./apiClient";

export const customerService = {
  getAll: (params) => apiClient.get("/customers", { params }),
  getById: (id) => apiClient.get(`/customers/${id}`),
  create: (payload) => apiClient.post("/customers", payload),
  update: (id, payload) => apiClient.put(`/customers/${id}`, payload),
  delete: (id) => apiClient.delete(`/customers/${id}`),
};