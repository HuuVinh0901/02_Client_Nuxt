<template>
  <div>
    <v-card class="elevation-4">
      <v-table v-if="orders.length > 0 && !loading" hover>
        <thead class="bg-blue-grey-lighten-5">
          <tr>
            <th class="text-left text-uppercase font-weight-bold">STT</th>
            <th class="text-left text-uppercase font-weight-bold">
              Mã đơn hàng
            </th>
            <th class="text-left text-uppercase font-weight-bold">
              Khách hàng
            </th>
            <th class="text-left text-uppercase font-weight-bold">Tổng tiền</th>
            <th class="text-left text-uppercase font-weight-bold">Ngày đặt</th>
            <th class="text-left text-uppercase font-weight-bold">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(order, index) in orders" :key="order.id">
            <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
            <td>{{ order.order_code }}</td>
            <td>{{ order.user.name }}</td>
            <td>{{ formatVND(order.total_amount) }}</td>
            <td>
              {{ new Date(order.created_at).toLocaleDateString("vi-VN") }}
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
                      @click="$emit('viewOrder', order)"
                    >
                      <v-icon size="20">mdi-eye-outline</v-icon>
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
        Không tìm thấy đơn hàng nào.
      </div>
    </v-card>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";
import { formatVND } from "@/utils/formatCurrency";
import { mdiEyeOutline } from "@mdi/js";

defineProps({
  orders: {
    type: Array,
    required: true,
  },
  currentPage: Number,
  itemsPerPage: Number,
  loading: Boolean,
});

defineEmits(["viewOrder"]);
</script>

<style scoped>
.elevation-4 {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
