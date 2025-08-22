import axios from "../plugins/axios";

export const getOrders = async (params) => {
  return await axios.get("/orders", { params });
};
export const createOrder = async (data) => {
  return await axios.post(`/orders`, data);
};
export const getPurchaseHistory = async (params) => {
  return await axios.get("/my-orders", { params });
};
