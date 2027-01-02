import api, { unwrapApiResponse } from "./api";

export const getCustomers = async (params = {}) => {
  const res = await api.get("/customers", { params });
  return unwrapApiResponse(res);
};

export const getCustomerById = async (id) => {
  const res = await api.get(`/customers/${id}`);
  return unwrapApiResponse(res);
};

export const createCustomer = async (payload) => {
  const res = await api.post("/customers", payload);
  return unwrapApiResponse(res);
};

export const updateCustomer = async (id, payload) => {
  const res = await api.put(`/customers/${id}`, payload);
  return unwrapApiResponse(res);
};

export const deleteCustomer = async (id) => {
  const res = await api.delete(`/customers/${id}`);
  return unwrapApiResponse(res);
};
