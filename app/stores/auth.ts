// stores/auth.ts
import { defineStore } from "pinia";
import { login, logout, getMe } from "@/services/authService";
import CryptoJS from "crypto-js";
import { useRouter } from "vue-router";

export const useAuthStore = defineStore("auth", () => {
  const router = useRouter();
  const runtimeConfig = useRuntimeConfig();
  const SECRET_KEY = runtimeConfig.public.appSecretKey;

  // State
  const isAuthenticated = ref(false);
  const isLoading = ref(true);
  const user = ref<any>(null);
  const token = ref<string | null>(null);
  const tokenExpiresAt = ref<number | null>(null);

  // Storage keys
  const TOKEN_KEY = "encrypted_token";
  const EXPIRES_KEY = "token_expires_at";

  // --- Helpers ---
  function encryptData(data: string) {
    return CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
  }

  function decryptData(encryptedData: string) {
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
      return bytes.toString(CryptoJS.enc.Utf8);
    } catch {
      return null;
    }
  }

  function isTokenExpired() {
    if (!tokenExpiresAt.value) return true;
    return Date.now() / 1000 > tokenExpiresAt.value;
  }

  function getStorage() {
    if (localStorage.getItem(TOKEN_KEY)) return localStorage;
    if (sessionStorage.getItem(TOKEN_KEY)) return sessionStorage;
    return null;
  }

  function clearAuth() {
    isAuthenticated.value = false;
    token.value = null;
    tokenExpiresAt.value = null;
    user.value = null;

    if (process.client) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(EXPIRES_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(EXPIRES_KEY);
    }
  }

  // --- Actions ---
  async function loginAction(credentials: any) {
    try {
      const res = await login(credentials);

      token.value = encryptData(res.token);
      tokenExpiresAt.value = res.expires_at;

      const storage = credentials.rememberMe ? localStorage : sessionStorage;
      storage.setItem(TOKEN_KEY, token.value);
      storage.setItem(EXPIRES_KEY, tokenExpiresAt.value.toString());

      await fetchUser();
    } catch (err) {
      clearAuth();
      throw err;
    }
  }

  async function fetchUser() {
    isLoading.value = true;
    console.log("GỌi");
    // Load token từ storage nếu chưa có
    if (!token.value && process.client) {
      const storage = getStorage();
      if (storage) {
        const encryptedToken = storage.getItem(TOKEN_KEY);
        token.value = encryptedToken ? decryptData(encryptedToken) : null;
        tokenExpiresAt.value = Number(storage.getItem(EXPIRES_KEY)) || null;
      }
    }

    // Token không hợp lệ
    if (!token.value || isTokenExpired()) {
      clearAuth();
      isLoading.value = false;
      return;
    }

    try {
      const me = await getMe();
      user.value = me;
      isAuthenticated.value = true;
      console.log("Me loaded:", me);
    } catch (err) {
      console.error("Fetch user error:", err);
      clearAuth();
    } finally {
      isLoading.value = false;
    }
  }

  async function logoutAction() {
    try {
      await logout();
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      clearAuth();
      if (process.client) router.push("/login");
    }
  }

  async function refreshUserInBackground() {
    try {
      const me = await getMe();
      user.value = me;
      isAuthenticated.value = true;
    } catch (err) {
      console.error("Refresh user failed:", err);
    }
  }
  if (process.client) {
    fetchUser();
  }
  return {
    isAuthenticated,
    isLoading,
    user,
    token,
    tokenExpiresAt,
    login: loginAction,
    logout: logoutAction,
    fetchUser,
    refreshUserInBackground,
    hasRole: (role: string) => user.value?.roles?.includes(role) || false,
    hasPermission: (perm: string) =>
      user.value?.permissions?.includes(perm) || false,
    encryptData,
    decryptData,
  };
});
