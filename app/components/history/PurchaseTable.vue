<template>
  <v-card class="elevation-4 rounded-lg">
    <v-table v-if="orders.length > 0 && !loading" hover>
      <thead class="bg-blue-grey-lighten-5">
        <tr>
          <th class="text-left text-uppercase font-weight-bold">STT</th>
          <th class="text-left text-uppercase font-weight-bold">Mã đơn hàng</th>
          <th class="text-left text-uppercase font-weight-bold">Tổng tiền</th>
          <th class="text-left text-uppercase font-weight-bold">Ngày đặt</th>
          <th class="text-left text-uppercase font-weight-bold">Thao tác</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(order, index) in orders" :key="order.id">
          <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
          <td>
            <span class="font-weight-medium text-primary">{{
              order.order_code
            }}</span>
          </td>
          <td>
            <span class="font-weight-bold text-success">{{
              formatVND(order.total_amount)
            }}</span>
          </td>

          <td>
            {{ new Date(order.created_at).toLocaleDateString("vi-VN") }}
          </td>

          <td class="text-center">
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
</template>

<script setup>
import { defineProps, defineEmits } from "vue";
import { formatVND } from "@/utils/formatCurrency";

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
.rounded-lg {
  border-radius: 12px;
}
</style>
