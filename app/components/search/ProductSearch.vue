<template>
  <SearchBase
    :search-term="searchTerm"
    :advanced-filter="advancedFilter"
    :items-length="productsLength"
    :can-advanced-search="canAdvancedSearch"
    placeholder="Tìm kiếm sản phẩm..."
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
              label="Tất cả sản phẩm"
              value=""
              color="primary"
            ></v-radio>
          </v-col>
          <v-col cols="12" sm="4">
            <v-radio
              label="Bán chạy nhất"
              value="topSelling"
              color="primary"
            ></v-radio>
          </v-col>
          <v-col cols="12" sm="4">
            <v-radio
              label="Bán ít nhất"
              value="leastSelling"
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
  productsLength: Number,
  canAdvancedSearch: Boolean,
});

const emit = defineEmits(["update:searchTerm", "update:advancedFilter", "search"]);
</script>