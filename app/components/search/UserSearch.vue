<template>
  <SearchBase
    :search-term="searchTerm"
    :advanced-filter="advancedFilter"
    :items-length="usersLength"
    :can-advanced-search="canAdvancedSearch"
    placeholder="Tìm kiếm theo tên hoặc email..."
    @update:searchTerm="$emit('update:searchTerm', $event)"
    @update:advancedFilter="$emit('update:advancedFilter', $event)"
    @search="$emit('search')"
  >
    <template #advancedFilters="{ localFilter }">
      <v-radio-group
        :model-value="localFilter"
        @update:model-value="v => $emit('update:advancedFilter', v)"
        @change="$emit('search')"
        hide-details
      >
        <v-row>
          <v-col cols="12" sm="4">
            <v-radio
              label="Tất cả người dùng"
              value=""
              color="primary"
            ></v-radio>
          </v-col>
          <v-col cols="12" sm="4">
            <v-radio
              label="Lượt mua nhiều nhất"
              value="topPurchases"
              color="primary"
            ></v-radio>
          </v-col>
          <v-col cols="12" sm="4">
            <v-radio
              label="Tổng giá trị đơn hàng cao nhất"
              value="topValue"
              color="primary"
            ></v-radio>
          </v-col>
        </v-row>
      </v-radio-group>
    </template>
  </SearchBase>
</template>

<script setup>
import SearchBase from "./SearchBase.vue";
import { defineProps, defineEmits } from "vue";

const props = defineProps({
  searchTerm: String,
  advancedFilter: String,
  usersLength: Number,
  canAdvancedSearch: Boolean,
});

const emit = defineEmits([
  "update:searchTerm",
  "update:advancedFilter",
  "search",
]);
</script>