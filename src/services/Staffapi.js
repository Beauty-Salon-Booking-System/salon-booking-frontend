import api from "./api";

// GET: Fetch all staff members
export const getStaff = async () => {
  return await api.get("/staff");
};

// GET: Fetch a staff member by ID
export const getStaffById = async (id) => {
  return await api.get(`/staff/${id}`);
};

// POST: Create a staff member
export const createStaff = async (staffData) => {
  return await api.post("/staff", staffData);
};

// PUT: Update a staff member
export const updateStaff = async (id, staffData) => {
  return await api.put(`/staff/${id}`, staffData);
};

// DELETE: Remove a staff member
export const deleteStaff = async (id) => {
  return await api.delete(`/staff/${id}`);
};