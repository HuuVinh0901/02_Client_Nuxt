import axios from "../plugins/axios";

export const getProducts = async (params) => {
  return await axios.get("/products", { params });
};
export const updateProducts = async (uuid, data) => {
  return await axios.post(`/products/${uuid}`, data);
};
export const deleteProducts = async (uuid) => {
  return await axios.delete(`/products/${uuid}`);
};
export const getTopSellingProducts = async (params) => {
  return await axios.get("/top-selling-products", { params });
};
export const getLeastSellingProducts = async (params) => {
  return await axios.get("/least-selling-products", { params });
};
export const getProductDetails = async (uuid) => {
  return await axios.get(`/products/${uuid}`);
};
export const createProducts = async (data) => {
  return await axios.post(`/products`, data);
};