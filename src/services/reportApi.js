import api, { unwrapApiResponse } from "./api";

export const getDailyReport = async (params = {}) => {
  const res = await api.get("/reports/daily", { params });
  return unwrapApiResponse(res);
};

export const getRevenueReport = async (params = {}) => {
  const res = await api.get("/reports/revenue", { params });
  return unwrapApiResponse(res);
};
