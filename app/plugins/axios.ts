import axios from "axios";
import { useAuthStore } from "@/stores/auth";

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  const instance = axios.create({
    baseURL: config.public.apiBase,
  });

  // Request interceptor
  instance.interceptors.request.use((cfg) => {
    const encryptedToken =
      localStorage.getItem("encrypted_token") ||
      sessionStorage.getItem("encrypted_token");
    if (encryptedToken) {
      try {
        // Khởi tạo store để gọi hàm giải mã
        const authStore = useAuthStore();
        // Giải mã token trước khi gửi đi
        const decryptedToken = authStore.decryptData(encryptedToken);

        if (decryptedToken) {
          cfg.headers.Authorization = `Bearer ${decryptedToken}`;
        }
      } catch (e) {
        console.error("Lỗi giải mã token trong Axios interceptor:", e);
        // Xóa token lỗi để tránh lặp lại
        localStorage.removeItem("encrypted_token");
      }
    }
    return cfg;
  });

  // Response interceptor
  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (process.client && error.response && error.response.status === 401) {
        const authStore = useAuthStore(); 
        // await authStore.logout();
        return navigateTo("/login");
      }
      return Promise.reject(error);
    }
  );
  return {
    provide: {
      axios: instance,
    },
  };
});
