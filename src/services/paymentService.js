// src/services/paymentService.js
import apiClient from "./apiClient";

export const paymentService = {
  recordPayment: (appointmentId, payload) =>
    apiClient.post(`/appointments/${appointmentId}/payment`, payload),
  getAll: (params) => apiClient.get("/payments", { params }),
  getById: (id) => apiClient.get(`/payments/${id}`),
};