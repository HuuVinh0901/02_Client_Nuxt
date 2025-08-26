<template>
  <v-row justify="center" align="center" class="fill-height login-page">
    <v-col cols="12" sm="8" md="5" lg="4">
      <v-card class="pa-8 login-card" elevation="10">
        <div class="text-center mb-8">
          <v-icon size="60" color="#4a90e2">mdi-lock-open-variant</v-icon>
          <h2 class="display-1 font-weight-bold mt-4 login-title">
            Đăng Nhập Tài Khoản
          </h2>
          <p class="subtitle-1 grey--text text--darken-1 mt-2">
            Chào mừng bạn quay trở lại!
          </p>
        </div>
        <v-alert
          v-if="errorMessage.general"
          type="error"
          variant="tonal"
          class="mt-4 mb-4"
          dismissible
        >
          {{ errorMessage.general }}
        </v-alert>
        <v-form @submit.prevent="handleLogin" ref="loginForm">
          <!-- Email -->
          <v-text-field
            v-model="email"
            label="Email"
            type="email"
            outlined
            rounded
            dense
            prepend-inner-icon="mdi-email"
            color="#4a90e2"
            class="mb-4"
            :rules="[(v) => !!v || 'Vui lòng nhập email']"
            :error-messages="errorMessage.email"
          ></v-text-field>

          <!-- Password -->
          <v-text-field
            v-model="password"
            label="Mật khẩu"
            type="password"
            outlined
            rounded
            dense
            prepend-inner-icon="mdi-lock"
            color="#4a90e2"
            class="mb-2"
            :rules="[(v) => !!v || 'Vui lòng nhập mật khẩu']"
            :error-messages="errorMessage.password"
          ></v-text-field>

          <v-row class="ma-0 mb-6" align="center" justify="space-between">
            <v-checkbox
              v-model="rememberMe"
              label="Ghi nhớ đăng nhập"
              color="#4a90e2"
              class="ma-0 pa-0"
              hide-details
            ></v-checkbox>

            <router-link to="/forgot-password" class="forgot-link">
              Quên mật khẩu?
            </router-link>
          </v-row>

          <v-btn
            type="submit"
            color="#4a90e2"
            class="login-button white--text"
            block
            x-large
            elevation="4"
            :loading="loading"
            :disabled="loading"
          >
            Đăng nhập
          </v-btn>
        </v-form>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
definePageMeta({
  layout: "auth",
})
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const email = ref("");
const password = ref("");
const router = useRouter();
const authStore = useAuthStore();
const loginForm = ref(null);
const loading = ref(false);
const rememberMe = ref(false);
const errorMessage = ref({
  email: "",
  password: "",
  general: "",
});

const handleLogin = async () => {
  const { valid } = await loginForm.value.validate();
  if (!valid) return;

  errorMessage.value = { email: "", password: "", general: "" };
  loading.value = true;

  try {
    await authStore.login({
      email: email.value,
      password: password.value,
      rememberMe: rememberMe.value,
    });
    router.push("/");
  } catch (err) {
    const response = err.response?.data;
    errorMessage.value = { email: "", password: "", general: "" };

    if (response?.errors?.length) {
      errorMessage.value.general = response.errors.flat().join(", ");
    } else {
      errorMessage.value.general = response?.message || "Đăng nhập thất bại";
    }
  } finally {
    loading.value = false;
  }
};
</script>
