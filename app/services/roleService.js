import axios from "../plugins/axios";

export const getAllRole = async () => {
  return await axios.get("/roles");
};