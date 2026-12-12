// src/services/reportService.js
import apiClient from "./apiClient";

export const reportService = {
  getDaily: (date) => apiClient.get("/reports/daily", { params: { date } }),
  getRevenue: (params) => apiClient.get("/reports/revenue", { params }),
};