import type { Role, RoleResponse } from "@/types/role";


export const getAllRole = async (): Promise<RoleResponse> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.get("/roles");
  return res.data.result;
};