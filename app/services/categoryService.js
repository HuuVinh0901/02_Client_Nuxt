import axios from "../plugins/axios";

export const getAllCategory = async () => {
  return await axios.get("/categories");
};
export const getAttributesByCategory = async (id) => {
  return await axios.get(`/categories/${id}/attributes`);
};