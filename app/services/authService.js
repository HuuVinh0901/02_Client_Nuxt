import axios from "../plugins/axios";

export const login = async (credentials) => {
  const res = await axios.post("/login", credentials);
  return res.data.result;
};
export const getMe = async () => {
  const response = await axios.get("/me"); 
  return response.data.result;
};
export const logout = async () => {
  await axios.post("/logout");
};
