<template>
  <v-container fluid class="pa-0 mb-4">
    <v-text-field
      :model-value="searchTerm"
      placeholder="Tìm kiếm theo mã đơn hàng, tên sản phẩm..."
      prepend-inner-icon="mdi-magnify"
      variant="solo"
      density="comfortable"
      hide-details
      clearable
      class="search-input"
      @update:model-value="$emit('update:searchTerm', $event)"
      @keyup.enter="$emit('search')"
    ></v-text-field>
  </v-container>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";

defineProps({
  searchTerm: String,
});

defineEmits(["update:searchTerm", "search"]);
</script>

<style scoped>
.search-input :deep(.v-field) {
  border-radius: 25px !important;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05) !important;
  transition: all 0.3s ease;
}

.search-input :deep(.v-field):hover {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;
}

.search-input :deep(.v-field__input) {
  padding-left: 10px !important;
  color: #333 !important;
}
</style>