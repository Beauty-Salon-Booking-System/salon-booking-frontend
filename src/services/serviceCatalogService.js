// src/services/serviceCatalogService.js
import apiClient from "./apiClient";

export const serviceCatalogService = {
  getAll: (params) => apiClient.get("/services", { params }),
  getById: (id) => apiClient.get(`/services/${id}`),
  create: (payload) => apiClient.post("/services", payload),
  update: (id, payload) => apiClient.put(`/services/${id}`, payload),
  deactivate: (id) => apiClient.delete(`/services/${id}`),
};