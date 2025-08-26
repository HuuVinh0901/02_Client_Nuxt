import axios from "axios";
import { useAuthStore } from "@/stores/auth";
import type { AxiosInstance } from "axios";

declare module "#app" {
  interface NuxtApp {
    $axios: AxiosInstance;
  }
}

declare module "@vue/runtime-core" {
  interface ComponentCustomProperties {
    $axios: AxiosInstance;
  }
}
export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  const instance = axios.create({
    baseURL: config.public.apiBase,
  });

  // Request interceptor
  instance.interceptors.request.use((cfg) => {
    if (process.client) {
      const authStore = useAuthStore();

      // Load token từ storage nếu cần
      if (!authStore.token) {
        authStore.fetchUser();
      }

      // Chỉ set header nếu token hợp lệ
      if (authStore.token && !authStore.isTokenExpired()) {
        cfg.headers.Authorization = `Bearer ${authStore.token}`;
      }
    }
    return cfg;
  });

  // Response interceptor
  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (process.client && error.response?.status === 401) {
        const authStore = useAuthStore();

        // Chỉ logout nếu token còn trong store
        if (authStore.token) {
          try {
            await authStore.logout();
          } catch (e) {
            console.error("Server logout failed:", e);
          }
        }

        // Sau đó mới redirect login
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
