<template>
  <div class="mt-4">
    <!-- Loading State -->
    <div v-if="loading" class="d-flex justify-center align-center py-12">
      <v-progress-circular
        indeterminate
        color="primary"
        size="64"
      ></v-progress-circular>
    </div>

    <!-- No Products Found -->
    <div v-else-if="products.length === 0" class="text-center py-12">
      <v-icon size="80" color="grey-lighten-1" class="mb-4"
        >mdi-package-variant</v-icon
      >
      <h3 class="text-h6 text-medium-emphasis mb-2">
        Không tìm thấy sản phẩm nào
      </h3>
    </div>

    <!-- Product Cards Grid -->
    <v-row v-else>
      <v-col
        v-for="(product, index) in products"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card class="h-100" elevation="2" hover>
          <!-- Product Image -->
          <div
            class="d-flex align-center justify-center position-relative"
            style="height: 200px"
          >
            <v-img
              v-if="product.image"
              :src="`${config.public.imageStorage}/${product.image}`"
              contain
              class="w-100 h-100"
            >
            </v-img>

            
          </div>

          <v-card-text>
            <!-- Category -->
            <v-chip
              size="x-small"
              color="blue-grey"
              variant="tonal"
              class="mb-2"
            >
              {{ product.category_name }}
            </v-chip>

            <!-- Product Name -->
            <h3
              class="text-h6 mb-2"
              style="line-height: 1.3; min-height: 2.6em"
            >
              {{ product.product_name }}
            </h3>

            <!-- Price -->
            <div class="mb-3">
              <span class="text-h5 font-weight-bold text-primary">
                {{ formatVND(product.price) }}
              </span>
            </div>

            <!-- Stock -->
            <div class="d-flex align-center mb-2">
              <v-icon size="16" color="grey-darken-1" class="me-2"
                >mdi-package-variant</v-icon
              >
              <span class="text-body-2">
                Kho:
                <strong :class="getStockColorClass(product.quantity)">{{
                  product.quantity
                }}</strong>
              </span>
            </div>

            <!-- Sales -->
            <div
              v-if="
                renderedFilter === 'topSelling' ||
                renderedFilter === 'leastSelling'
              "
              class="d-flex align-center mb-2"
            >
              <v-icon size="16" color="grey-darken-1" class="me-2"
                >mdi-chart-line</v-icon
              >
              <span class="text-body-2">
                Đã bán:
                <strong class="text-success">{{
                  product.total_sales || 0
                }}</strong>
              </span>
            </div>
          </v-card-text>

          <!-- Actions -->
          <v-card-actions class="d-flex ga-2">
            <v-tooltip text="Xem chi tiết" location="top">
              <template v-slot:activator="{ props }">
                <v-btn
                  v-bind="props"
                  icon
                  size="small"
                  color="primary"
                  variant="tonal"
                  @click="$emit('view-product', product)"
                >
                  <v-icon size="18">mdi-eye-outline</v-icon>
                </v-btn>
              </template>
            </v-tooltip>

            <v-tooltip v-if="canEdit" text="Cập nhật" location="top">
              <template v-slot:activator="{ props }">
                <v-btn
                  v-bind="props"
                  icon
                  size="small"
                  color="warning"
                  variant="tonal"
                  @click="$emit('edit-product', product)"
                >
                  <v-icon size="18">mdi-pencil-outline</v-icon>
                </v-btn>
              </template>
            </v-tooltip>

            <v-tooltip v-if="canDelete" text="Xóa" location="top">
              <template v-slot:activator="{ props }">
                <v-btn
                  v-bind="props"
                  icon
                  size="small"
                  color="error"
                  variant="tonal"
                  @click="$emit('delete-product', product)"
                >
                  <v-icon size="18">mdi-trash-can-outline</v-icon>
                </v-btn>
              </template>
            </v-tooltip>

            <v-spacer></v-spacer>

            <!-- <v-btn
              size="small"
              color="primary"
              @click="$emit('view-product', product)"
            >
              Chi tiết
            </v-btn> -->
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { formatVND } from "@/utils/formatCurrency";
import { mdiEyeOutline, mdiPencilOutline, mdiTrashCanOutline } from "@mdi/js";

const props = defineProps({
  products: { type: Array, required: true },
  currentPage: Number,
  itemsPerPage: Number,
  renderedFilter: String,
  advancedFilter: String,
  canView: Boolean,
  canEditAll: Boolean,
  canDelete: Boolean,
  canEdit: Boolean,
  isCurrentUser: Function,
  loading: Boolean,
});
const config = useRuntimeConfig();
defineEmits(["view-product", "edit-product", "delete-product"]);

// Helper function to determine stock color class
const getStockColorClass = (quantity) => {
  if (quantity === 0) return "text-error";
  if (quantity < 10) return "text-warning";
  return "text-success";
};
</script>

<style scoped>
/* Minimal custom CSS - mostly using Vuetify classes */
</style>
