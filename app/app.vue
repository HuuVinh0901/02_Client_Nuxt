<template>
  <div v-if="!isReady" class="loading-container">
    <v-progress-circular
      :size="70"
      :width="7"
      color="primary"
      indeterminate
    ></v-progress-circular>
    <p class="loading-text">Đang tải...</p>
  </div>

  <NuxtLayout v-else />
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useNuxtApp } from '#app';

const isReady = ref(false);
const nuxtApp = useNuxtApp();

onMounted(() => {
  // Hook vào sự kiện khi ứng dụng Nuxt đã hoàn tất quá trình mounted
  nuxtApp.hook('app:mounted', () => {
    isReady.value = true;
  });
});
</script>

<style scoped>
/* Định dạng cho container màn hình chờ */
.loading-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #ffffff; /* Hoặc màu nền phù hợp với theme của bạn */
  z-index: 9999; /* Đảm bảo màn hình chờ nằm trên tất cả các thành phần khác */
}

.loading-text {
  margin-top: 20px;
  color: #333;
  font-size: 1.2rem;
}
</style>