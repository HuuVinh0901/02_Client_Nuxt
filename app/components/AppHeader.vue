<template>
  <v-app-bar app dark flat class="custom-app-bar">
    <v-container fluid class="d-flex align-center">
      <router-link
        to="/"
        class="text-decoration-none d-flex align-center text-white pa-3"
      >
        <v-icon size="28" class="mr-2">mdi-store</v-icon>
        <span class="font-weight-bold">MyShop</span>
      </router-link>

      <div class="d-none d-sm-flex flex-grow-1 justify-center align-center">
        <v-btn
          to="/"
          text
          exact
          active-class="custom-active"
          class="text-white"
        >
          <v-icon class="mr-2">mdi-home</v-icon>
          Trang chủ
        </v-btn>

        <v-btn
          to="/products"
          text
          active-class="custom-active"
          class="text-white"
        >
          <v-icon class="mr-2">mdi-package-variant</v-icon>
          Sản phẩm
        </v-btn>

        <v-btn to="/users" text active-class="custom-active" class="text-white">
          <v-icon class="mr-2">mdi-account-group</v-icon>
          Tài khoản
        </v-btn>

        <v-btn
          to="/orders"
          text
          active-class="custom-active"
          class="text-white"
        >
          <v-icon class="mr-2">mdi-receipt-clock-outline</v-icon>
          Đơn hàng
        </v-btn>

        <v-btn to="/logs" text active-class="custom-active" class="text-white">
          <v-icon class="mr-2">mdi-chart-line</v-icon>
          Nhật ký hoạt động
        </v-btn>
      </div>

      <div class="d-flex align-center ml-auto">
        <template v-if="isAuthenticated">
          <v-tooltip bottom>
            <template v-slot:activator="{ props }">
              <v-btn icon to="/my-orders" v-bind="props" class="mr-3">
                <v-icon>mdi-history</v-icon>
              </v-btn>
            </template>
            <span>Lịch sử đơn hàng</span>
          </v-tooltip>

          <v-tooltip bottom>
            <template v-slot:activator="{ props }">
              <v-btn icon to="/carts" v-bind="props" class="mr-3">
                <v-icon>mdi-cart</v-icon>
              </v-btn>
            </template>
            <span>Giỏ hàng</span>
          </v-tooltip>

          <v-menu>
            <template v-slot:activator="{ props }">
              <v-btn v-bind="props" class="text-none d-flex align-center" text>
                <v-avatar size="40" class="mr-2" style="border: 2px solid #fff">
                  <v-img
                    :src="user?.avatar || DefaultImage"
                    alt="User Avatar"
                  />
                </v-avatar>
                <span class="font-weight-medium">{{
                  user?.name || "User"
                }}</span>
              </v-btn>
            </template>
            <v-list>
              <v-list-item to="/profile">
                <v-list-item-title>Thông tin cá nhân</v-list-item-title>
              </v-list-item>
              <v-list-item @click="logout">
                <v-list-item-title>Đăng xuất</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>

        <v-btn
          v-else
          to="/login"
          outlined
          color="white"
          class="text-none font-weight-bold"
          large
        >
          <v-icon class="mr-2">mdi-account</v-icon>
          Đăng nhập
        </v-btn>
      </div>
    </v-container>
  </v-app-bar>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";
import { mdiAccount } from "@mdi/js";
import { computed } from "vue";
import DefaultImage from "@/assets/images/default-avatar.png";
const authStore = useAuthStore();
const user = computed(() => authStore.user);
const isAuthenticated = computed(() => authStore.isAuthenticated);

const logout = async () => {
  await authStore.logout();
};
</script>

<style scoped>
/* Giữ nguyên CSS cũ */
.custom-app-bar {
  background: linear-gradient(90deg, #4a90e2, #7b2cbf) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2) !important;
  z-index: 1000 !important;
}

.custom-active {
  position: relative; /* Để ::after bám đúng vào button */
}
.custom-active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 70%;
  height: 3px;
  background: linear-gradient(90deg, #a3bffa, #d3aaff);
  border-radius: 2px;
  animation: underlineFade 0.4s ease-in-out;
}

.custom-app-bar .v-btn {
  font-weight: 600 !important;
}

@keyframes underlineFade {
  from {
    width: 0;
  }
  to {
    width: 70%;
  }
}
</style>
