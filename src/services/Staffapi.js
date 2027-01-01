import api from "./api";

export const getStaff = async () => {
  return await api.get("/staff");
};

export const getStaffById = async (id) => {
  return await api.get(`/staff/${id}`);
};

export const createStaff = async (staffData) => {
  return await api.post("/staff", staffData);
};

export const updateStaff = async (id, staffData) => {
  return await api.put(`/staff/${id}`, staffData);
};

export const deleteStaff = async (id) => {
  return await api.delete(`/staff/${id}`);
};