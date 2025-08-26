import type { User, UserResponse } from "@/types/user";

export const getUsers = async (params?: Record<string, any>): Promise<UserResponse> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/users", { params });
  return res.data.result;
};

export const getTopBuyersByQuantity = async (params?: Record<string, any>): Promise<User[]> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/top-purchases", { params });
  return res.data.result;
};

export const getTopBuyersBySpent = async (params?: Record<string, any>): Promise<User[]> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/top-spent", { params });
  return res.data.result;
};

export const getUserDetail = async (uuid: string): Promise<User> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get(`/users/${uuid}`);
  return res.data.result;
};

export const createUser = async (data: any): Promise<User> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.post("/register", data);
  return res.data.result;
};

export const updateUser = async (uuid: string, data: any): Promise<User> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.put(`/users/${uuid}`, data);
  return res.data.result;
};

export const deleteUser = async (uuid: string): Promise<void> => {
  const { $axios } = useNuxtApp();
  await $axios.delete(`/users/${uuid}`);
};
