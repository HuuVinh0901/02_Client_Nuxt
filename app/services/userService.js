import axios from "../plugins/axios";

export const getUsers = async (params) => {
  return await axios.get("/users", { params });
};
export const getTopBuyersByQuantity = async (params) => {
  return await axios.get("/top-purchases", { params });
};
export const getTopBuyersBySpent = async (params) => {
  return await axios.get("/top-spent", { params });
};
export const getUserDetail = async (uuid) => {
  return await axios.get(`/users/${uuid}`);
};
export const createUser = async (data) => {
  return await axios.post("/register", data);
};
export const updateUser = async (uuid, data) => {
  return await axios.put(`/users/${uuid}`, data);
};
export const deleteUser = async (uuid) => {
  return await axios.delete(`/users/${uuid}`);
};
