<template>
  <v-row justify="center" align="center" class="fill-height login-page">
    <v-col cols="12" sm="8" md="5" lg="4">
      <v-card class="pa-8 login-card" elevation="10">
        <div class="text-center mb-8">
          <v-icon size="60" color="#4a90e2">mdi-lock-open-variant</v-icon>
          <h2 class="display-1 font-weight-bold mt-4 login-title">Đăng Nhập Tài Khoản</h2>
          <p class="subtitle-1 grey--text text--darken-1 mt-2">Chào mừng bạn quay trở lại!</p>
        </div>
        <v-form @submit.prevent="handleLogin" ref="loginForm">
          <v-text-field
            v-model="email"
            label="Email"
            type="email"
            required
            outlined
            rounded
            dense
            prepend-inner-icon="mdi-email"
            color="#4a90e2"
            class="mb-4"
          ></v-text-field>

          <v-text-field
            v-model="password"
            label="Mật khẩu"
            type="password"
            required
            outlined
            rounded
            dense
            prepend-inner-icon="mdi-lock"
            color="#4a90e2"
            class="mb-2"
          ></v-text-field>

          <div class="text-end mb-6">
            <router-link to="/forgot-password" class="forgot-link">
              Quên mật khẩu?
            </router-link>
          </div>

          <v-btn
            type="submit"
            color="#4a90e2"
            class="login-button white--text"
            block
            x-large
            elevation="4"
          >
            Đăng nhập
          </v-btn>
        </v-form>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from "~/stores/auth";
definePageMeta({
  layout: "auth",
});
const email = ref("");
const password = ref("");
const authStore = useAuthStore();

const handleLogin = async () => {
  try {
    await authStore.login({
      email: email.value,
      password: password.value,
    });
    return navigateTo("/");
  } catch (err) {
    alert(
      "Đăng nhập thất bại: " + (err.response?.data?.message || err.message)
    );
  }
};
</script>

<style scoped>
.login-page {
  background: linear-gradient(135deg, #f0f4f8, #e0e6ed);
  background-size: cover;
}

.login-card {
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  animation: fadeIn 1s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.login-title {
  color: #4a90e2;
}

.forgot-link {
  color: #4a90e2;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.forgot-link:hover {
  color: #357abd;
  text-decoration: underline;
}

.login-button {
  font-weight: bold;
  letter-spacing: 1px;
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  background: #4a90e2 !important;
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(74, 144, 226, 0.4);
}
</style>