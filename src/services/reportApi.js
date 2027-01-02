import api from "./api";

export const getDailyReport = async (params = {}) => {
  const res = await api.get("/reports/daily", { params });
  return res?.data ?? res;
};

export const getRevenueReport = async (params = {}) => {
  const res = await api.get("/reports/revenue", { params });
  return res?.data ?? res;
};