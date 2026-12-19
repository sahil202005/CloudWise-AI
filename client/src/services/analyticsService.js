
import api from "./api";

export const getOverview = async () => {
  const response = await api.get("/analytics/overview");
  return response.data.data;
};

export const getProviderCosts = async () => {
  const response = await api.get("/analytics/provider-cost");
  return response.data.data;
};

export const getMonthlyTrends = async () => {
  const response = await api.get("/analytics/monthly-trends");
  return response.data.data;
};

export const getProjectCosts = async () => {
  const response = await api.get("/analytics/project-cost");
  return response.data.data;
};

export const getBudgetUtilization = async () => {
  const response = await api.get("/analytics/budget-utilization");
  return response.data.data;
};
