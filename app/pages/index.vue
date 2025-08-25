<template>
  <div class="full-image">
    <img src="../assets/images/home_background.png" alt="Full Page Image" />
  </div>
</template>
<script setup lang="ts">
definePageMeta({
  // middleware: "auth",
  requiresAuth: true,
});
</script>
<style scoped>
.full-image {
  width: 100%;
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
}

.full-image img {
  max-width: 100%; 
  min-height: 500px; 
  object-fit: contain; 
}
</style>
