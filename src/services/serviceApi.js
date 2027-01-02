import api, { unwrapApiResponse } from "./api";

// GET: Fetch all services (supports search, page, per_page, is_active)
export const getServices = async (params = {}) => {
  const res = await api.get("/services", { params });
  return unwrapApiResponse(res);
};

// GET: Fetch service by ID
export const getServiceById = async (id) => {
  const res = await api.get(`/services/${id}`);
  return unwrapApiResponse(res);
};

// POST: Create new service (supports FormData for Cloudinary image)
export const createService = async (serviceData) => {
  const isFormData = serviceData instanceof FormData;
  const res = await api.post("/services", serviceData, {
    headers: isFormData ? { "Content-Type": "multipart/form-data" } : undefined,
  });
  return unwrapApiResponse(res);
};

// PUT / POST(_method=PUT): Update service
export const updateService = async (id, serviceData) => {
  const isFormData = serviceData instanceof FormData;

  if (isFormData) {
    serviceData.append("_method", "PUT");
    const res = await api.post(`/services/${id}`, serviceData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return unwrapApiResponse(res);
  }

  const res = await api.put(`/services/${id}`, serviceData);
  return unwrapApiResponse(res);
};

// DELETE: Soft-deactivate service (is_active = false)
export const deleteService = async (id) => {
  const res = await api.delete(`/services/${id}`);
  return unwrapApiResponse(res);
};
