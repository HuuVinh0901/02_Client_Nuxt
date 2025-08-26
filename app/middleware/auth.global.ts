import { useAuthStore } from "@/stores/auth";

export default defineNuxtRouteMiddleware(async (to) => {
  const authStore = useAuthStore();

  // Kiểm tra nếu đang loading thì không làm gì cả
  if (authStore.isLoading) {
    return;
  }

  if (to.meta.requiresAuth) {
    if (!authStore.isAuthenticated) {
      return navigateTo("/login");
    }
  }

  // Logic kiểm tra quyền hạn vẫn giữ nguyên
  if (to.meta.permissions) {
    const ok = (to.meta.permissions as string[]).some((p) =>
      authStore.hasPermission(p)
    );
    if (!ok) {
      return navigateTo("/forbidden");
    }
  }
});