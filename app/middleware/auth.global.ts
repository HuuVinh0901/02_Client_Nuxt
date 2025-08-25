import { useAuthStore } from "@/stores/auth";

export default defineNuxtRouteMiddleware(async (to) => {
  const authStore = useAuthStore();

  // Kiểm tra nếu đang loading thì không làm gì cả
  if (authStore.isLoading) {
    return;
  }

  // Nếu có token mà chưa có user → fetch user
  if (authStore.token && !authStore.user) {
    await authStore.fetchUser();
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