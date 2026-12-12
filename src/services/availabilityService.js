// src/services/availabilityService.js
import apiClient from "./apiClient";

export const availabilityService = {
  getSlots: ({ service_id, stylist_id, date }) =>
    apiClient.get("/availability", { params: { service_id, stylist_id, date } }),
};