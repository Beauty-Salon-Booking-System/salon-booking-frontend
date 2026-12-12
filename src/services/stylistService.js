// src/services/stylistService.js
import apiClient from "./apiClient";

export const stylistService = {
  getAll: (params) => apiClient.get("/stylists", { params }),
  getById: (id) => apiClient.get(`/stylists/${id}`),
  create: (payload) => apiClient.post("/stylists", payload),
  update: (id, payload) => apiClient.put(`/stylists/${id}`, payload),
  deactivate: (id) => apiClient.delete(`/stylists/${id}`),
  replaceServices: (id, service_ids) =>
    apiClient.put(`/stylists/${id}/services`, { service_ids }),
  getWorkingHours: (id) => apiClient.get(`/stylists/${id}/working-hours`),
  replaceWorkingHours: (id, hours) =>
    apiClient.put(`/stylists/${id}/working-hours`, { hours }),
};