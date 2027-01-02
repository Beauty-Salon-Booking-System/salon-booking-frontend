import api from "./api";

export const getAvailability = async (params) => {
  const res = await api.get("/availability", { params });
  return res?.data ?? res;
};

export const getAppointments = async (params = {}) => {
  const res = await api.get("/appointments", { params });
  return res?.data ?? res;
};

export const getAppointmentById = async (id) => {
  const res = await api.get(`/appointments/${id}`);
  return res?.data ?? res;
};

export const createAppointment = async (payload) => {
  const res = await api.post("/appointments", payload);
  return res?.data ?? res;
};

export const confirmAppointment = async (id) => {
  const res = await api.patch(`/appointments/${id}/confirm`);
  return res?.data ?? res;
};

export const rescheduleAppointment = async (id, payload) => {
  const res = await api.patch(`/appointments/${id}/reschedule`, payload);
  return res?.data ?? res;
};

export const cancelAppointment = async (id, payload) => {
  const res = await api.patch(`/appointments/${id}/cancel`, payload);
  return res?.data ?? res;
};

export const updateAppointmentStatus = async (id, payload) => {
  const res = await api.patch(`/appointments/${id}/status`, payload);
  return res?.data ?? res;
};

export const getAppointmentHistory = async (id) => {
  const res = await api.get(`/appointments/${id}/history`);
  return res?.data ?? res;
};