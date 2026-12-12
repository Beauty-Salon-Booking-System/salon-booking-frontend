// src/services/appointmentService.js
import apiClient from "./apiClient";

export const appointmentService = {
  getAll: (params) => apiClient.get("/appointments", { params }),
  getById: (id) => apiClient.get(`/appointments/${id}`),
  create: (payload) => apiClient.post("/appointments", payload),
  confirm: (id) => apiClient.patch(`/appointments/${id}/confirm`),
  reschedule: (id, payload) =>
    apiClient.patch(`/appointments/${id}/reschedule`, payload),
  cancel: (id, cancellation_reason) =>
    apiClient.patch(`/appointments/${id}/cancel`, { cancellation_reason }),
  updateStatus: (id, payload) =>
    apiClient.patch(`/appointments/${id}/status`, payload),
  getHistory: (id) => apiClient.get(`/appointments/${id}/history`),
};