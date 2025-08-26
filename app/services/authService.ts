import type { LoginCredentials, LoginResult, AuthUser } from "@/types/auth";

export const login = async (credentials: LoginCredentials): Promise<LoginResult> => {
  const { $axios } = useNuxtApp();
  const res = await $axios.post("/login", credentials);
  return res.data.result as LoginResult;
};

export const getMe = async (): Promise<AuthUser> => {
  const { $axios } = useNuxtApp();
  const response = await $axios.get("/me");
  return response.data.result as AuthUser;
};

export const logout = async (): Promise<void> => {
  const { $axios } = useNuxtApp();
  await $axios.post("/logout");
};