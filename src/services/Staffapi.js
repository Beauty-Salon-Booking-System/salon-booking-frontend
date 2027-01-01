import api from "./api";

export const getStaff = async (params = {}) => {
  const res = await api.get("/stylists", { params });
  return res?.data ?? res;
};

export const getStaffById = async (id) => {
  const res = await api.get(`/stylists/${id}`);
  return res?.data ?? res;
};

export const createStaff = async (staffData) => {
  const res = await api.post("/stylists", staffData);
  return res?.data ?? res;
};

export const updateStaff = async (id, staffData) => {
  const res = await api.put(`/stylists/${id}`, staffData);
  return res?.data ?? res;
};

export const deleteStaff = async (id) => {
  const res = await api.delete(`/stylists/${id}`);
  return res?.data ?? res;
};

export const updateStaffServices = async (id, serviceIds) => {
  const res = await api.put(`/stylists/${id}/services`, {
    service_ids: serviceIds,
  });
  return res?.data ?? res;
};

export const getStaffWorkingHours = async (id) => {
  const res = await api.get(`/stylists/${id}/working-hours`);
  return res?.data ?? res;
};

export const updateStaffWorkingHours = async (id, hours) => {
  const res = await api.put(`/stylists/${id}/working-hours`, { hours });
  return res?.data ?? res;
};