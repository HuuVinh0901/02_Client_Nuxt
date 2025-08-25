<template>
  <div class="pagination-container mt-4">
    <v-row align="center" justify="center">
      <v-col cols="auto">
        <v-pagination
          v-if="totalPages > 1"
          :length="totalPages"
          :model-value="currentPage"
          @update:model-value="$emit('goToPage', $event)"
          color="primary"
          rounded="pill"
        />
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref, watch } from "vue";

const props = defineProps({
  totalPages: Number,
  currentPage: Number,
});
defineEmits(["prevPage", "nextPage", "goToPage"]);
</script>
<style scoped>
.pagination-container {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 10px 20px;
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
</style>
