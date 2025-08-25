<template>
  <div class="product-table-wrapper">
    <v-card class="elevation-4">
      <v-table v-if="products.length > 0 && !loading" hover>
        <thead class="bg-blue-grey-lighten-5">
          <tr>
            <th class="text-left text-uppercase font-weight-bold">STT</th>
            <th class="text-left text-uppercase font-weight-bold">Danh mục</th>
            <th class="text-left text-uppercase font-weight-bold">Tên sản phẩm</th>
            <th class="text-left text-uppercase font-weight-bold">Giá</th>
            <th class="text-left text-uppercase font-weight-bold">Số lượng trong kho</th>
            <th
              v-if="renderedFilter === 'topSelling' || renderedFilter === 'leastSelling'"
              class="text-left text-uppercase font-weight-bold"
            >
              Số lượng đã bán
            </th>
            <th class="text-left text-uppercase font-weight-bold">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(product, index) in products" :key="product.id">
            <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
            <td>{{ product.category_name }}</td>
            <td>{{ product.product_name }}</td>
            <td>{{ formatVND(product.price) }}</td>
            <td>{{ product.quantity }}</td>
            <td
              v-if="renderedFilter === 'topSelling' || renderedFilter === 'leastSelling'"
            >
              {{ product.total_sales || 0 }}
            </td>
            <td>
              <div class="d-flex ga-2">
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
                      <v-icon size="20">mdi-eye-outline</v-icon>
                    </v-btn>
                  </template>
                </v-tooltip>

                <v-tooltip v-if="canEdit" text="Cập nhật sản phẩm" location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn
                      v-bind="props"
                      icon
                      size="small"
                      color="warning"
                      variant="tonal"
                      @click="$emit('edit-product', product)"
                    >
                      <v-icon size="20">mdi-pencil-outline</v-icon>
                    </v-btn>
                  </template>
                </v-tooltip>

                <v-tooltip v-if="canDelete" text="Xóa sản phẩm" location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn
                      v-bind="props"
                      icon
                      size="small"
                      color="error"
                      variant="tonal"
                      @click="$emit('delete-product', product)"
                    >
                      <v-icon size="20">mdi-trash-can-outline</v-icon>
                    </v-btn>
                  </template>
                </v-tooltip>
              </div>
            </td>
          </tr>
        </tbody>
      </v-table>

      <div v-else-if="loading" class="d-flex justify-center align-center py-5">
        <v-progress-circular
          indeterminate
          color="primary"
          size="64"
        ></v-progress-circular>
      </div>

      <div v-else class="text-center text-medium-emphasis py-3">
        Không tìm thấy sản phẩm nào.
      </div>
    </v-card>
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

defineEmits([
  "view-product",
  "edit-product",
  "delete-product",
]);
</script>

<style scoped>
.product-table-wrapper {
  margin-top: 1rem;
}
</style>