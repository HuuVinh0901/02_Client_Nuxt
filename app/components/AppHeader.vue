<template>
  <v-app-bar app dark flat class="custom-app-bar">
    <v-container fluid class="d-flex align-center">
      <router-link
        to="/"
        class="text-decoration-none d-flex align-center text-white pa-3"
      >
        <svg-icon type="mdi" :path="mdiStore" size="28" class="mr-2" />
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
          <svg-icon type="mdi" :path="mdiHome" class="mr-2 text-white" />
          Trang chủ
        </v-btn>

        <v-btn
          to="/products"
          text
          active-class="custom-active"
          class="text-white"
        >
          <svg-icon
            type="mdi"
            :path="mdiPackageVariant"
            class="mr-2 text-white"
          />
          Sản phẩm
        </v-btn>

        <v-btn to="/users" text active-class="custom-active" class="text-white">
          <svg-icon
            type="mdi"
            :path="mdiAccountGroup"
            class="mr-2 text-white"
          />
          Tài khoản
        </v-btn>

        <v-btn
          to="/orders"
          text
          active-class="custom-active"
          class="text-white"
        >
          <svg-icon
            type="mdi"
            :path="mdiReceiptClockOutline"
            class="mr-2 text-white"
          />
          Đơn hàng
        </v-btn>
        <v-btn
          to="/activity-logs"
          text
          active-class="custom-active"
          class="text-white"
        >
          <svg-icon type="mdi" :path="mdiChartLine" class="mr-2 text-white" />
          Nhật ký hoạt động
        </v-btn>
      </div>

      <div class="d-flex align-center ml-auto">
        <template>
          <template v-if="user">
            <v-tooltip bottom>
              <template v-slot:activator="{ on, attrs }">
                <v-btn
                  icon
                  to="/my-orders"
                  v-bind="attrs"
                  v-on="on"
                  class="mx-1"
                >
                  <!-- <svg-icon type="mdi" :path="mdiHistory" size="24" /> -->
                  <v-icon left>mdi-history</v-icon>
                </v-btn>
              </template>
              <span>Lịch sử đơn hàng</span>
            </v-tooltip>

            <v-tooltip bottom>
              <template v-slot:activator="{ on, attrs }">
                <v-btn icon to="/carts" v-bind="attrs" v-on="on" class="mr-3">
                  <svg-icon type="mdi" :path="mdiCart" size="24" />
                </v-btn>
              </template>
              <span>Giỏ hàng</span>
            </v-tooltip>

            <v-menu>
              <template v-slot:activator="{ props }">
                <v-btn
                  v-bind="props"
                  class="text-none d-flex align-center"
                  text
                >
                  <v-avatar
                    size="40"
                    class="mr-2"
                    style="border: 2px solid #fff"
                  >
                    <v-img :src="DefaultImage" alt="User Avatar"></v-img>
                  </v-avatar>
                  <span class="font-weight-medium">{{ "User" }}</span>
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
            to="/login"
            outlined
            color="white"
            class="text-none font-weight-bold"
            large
          >
            <svg-icon type="mdi" :path="mdiAccount" class="mr-2" />
            Đăng nhập
          </v-btn>
        </template>
      </div>
    </v-container>
  </v-app-bar>
</template>

<script setup>
import { useAuthStore } from "@/stores/auth"; // store chứa thông tin user
import { watch, computed } from "vue";
import DefaultImage from "@/assets/images/default-avatar.png";

import { mdiHistory, mdiCart, mdiAccount, mdiLogout } from "@mdi/js";

const authStore = useAuthStore();

const user = computed(() => authStore.user);
watch(user, (val) => {
  console.log("User updated:", val); // sẽ log user sau khi fetch xong
});

const logout = async () => {
  try {
    await authStore.logout(); // gọi action logout trong store
    navigateTo("/login");
  } catch (error) {
    console.error("Logout error:", error);
  }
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
