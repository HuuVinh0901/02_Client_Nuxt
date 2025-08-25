<template>
  <div class="search-container mb-6">
    <!-- Search input -->
    <v-text-field
      v-model="localSearchTerm"
      :placeholder="placeholder"
      prepend-inner-icon="mdi-magnify"
      variant="solo"
      density="compact"
      hide-details
      clearable
      class="search-input"
      @input="$emit('search')"
    ></v-text-field>

    <div class="mt-3">
      <p v-if="itemsLength" class="text-caption text-grey-darken-1">
        Đã tìm thấy <span class="font-weight-bold">{{ itemsLength }}</span> kết
        quả
      </p>
    </div>

    <!-- Advanced search toggle -->
    <div v-if="canAdvancedSearch" class="mt-4 d-flex justify-start">
      <v-btn
        variant="outlined"
        color="primary"
        class="advanced-toggle"
        @click="toggleAdvanced"
      >
        Tìm kiếm nâng cao
      </v-btn>
    </div>

    <!-- Advanced filters slot -->
    <v-expand-transition>
      <v-card
        v-if="showAdvanced && canAdvancedSearch"
        class="advanced-card mt-4"
        elevation="4"
      >
        <v-card-text>
          <slot name="advancedFilters" :localFilter="localFilter" />
        </v-card-text>
      </v-card>
    </v-expand-transition>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  searchTerm: String,
  advancedFilter: String,
  itemsLength: Number,
  canAdvancedSearch: Boolean,
  placeholder: { type: String, default: "Tìm kiếm..." },
});

const emit = defineEmits([
  "update:searchTerm",
  "update:advancedFilter",
  "search",
]);

const localSearchTerm = ref(props.searchTerm || "");
const localFilter = ref(props.advancedFilter || "");
const showAdvanced = ref(false);

// Sync props -> local
watch(() => props.searchTerm, (v) => (localSearchTerm.value = v));
watch(() => props.advancedFilter, (v) => (localFilter.value = v));

// Sync local -> emit
watch(localSearchTerm, (v) => emit("update:searchTerm", v));
watch(localFilter, (v) => emit("update:advancedFilter", v));

const toggleAdvanced = () => {
  showAdvanced.value = !showAdvanced.value;
  if (!showAdvanced.value) {
    localFilter.value = "";
    emit("search");
  }
};
</script>

<style scoped>
.search-container {
  width: 100%; /* Loại bỏ max-width để mở rộng toàn bộ */
  padding: 20px 40px; /* Tăng padding để cân đối */
  background: linear-gradient(135deg, #ffffff 0%, #f0f4f8 100%);
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.search-input :deep(.v-field) {
  border-radius: 25px !important;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05) !important;
  width: 100%; /* Đảm bảo input chiếm toàn bộ chiều rộng container */
}

.search-input :deep(.v-field__input) {
  padding-left: 40px !important;
  color: #333 !important;
}

.advanced-toggle {
  border-radius: 20px !important;
  text-transform: none;
  padding: 8px 24px; /* Tăng padding cho nút */
}

.advanced-card {
  border-radius: 12px !important;
  background: #fff !important;
  transition: all 0.3s ease !important;
  width: 100%; /* Đảm bảo card mở rộng toàn bộ */
}

.advanced-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1) !important;
}

.text-grey-darken-1 {
  font-size: 0.9rem !important;
}
</style>