
import api from "./api";

// GET: Fetch all services
export const getServices = async () => {
  return await api.get("/services");
};

// GET: Fetch service by ID
export const getServiceById = async (id) => {
  return await api.get(`/services/${id}`);
};

// POST: Create new service
export const createService = async (serviceData) => {
  return await api.post("/services", serviceData);
};

// PUT: Update service
export const updateService = async (id, serviceData) => {
  return await api.put(`/services/${id}`, serviceData);
};

// DELETE: Delete service
export const deleteService = async (id) => {
  return await api.delete(`/services/${id}`);
};
