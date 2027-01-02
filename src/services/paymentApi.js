import api from "./api";

export const getPayments = async (params = {}) => {
  const res = await api.get("/payments", { params });
  return res?.data ?? res;
};

export const getPaymentById = async (id) => {
  const res = await api.get(`/payments/${id}`);
  return res?.data ?? res;
};

export const recordAppointmentPayment = async (appointmentId, payload) => {
  const res = await api.post(`/appointments/${appointmentId}/payment`, payload);
  return res?.data ?? res;
};