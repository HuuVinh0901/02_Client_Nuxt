<template>
  <v-dialog v-model="isOpen" v-if="selectedOrder" max-width="800" persistent>
    <v-card class="pa-4" elevation="4" rounded="lg" color="white">
      <v-toolbar color="surface" flat density="compact">
        <v-toolbar-title class="text-h6 font-weight-bold text-grey-darken-3">
          Chi tiết hóa đơn
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <svg-icon
          type="mdi"
          :path="mdiClose"
          class="cursor-pointer text-gray-600 hover:text-red-500 transition mr-3"
          @click="closeModal"
        />
      </v-toolbar>

      <v-divider class="mb-4" />

      <!-- Order Info -->
      <v-card-text class="pa-6">
        <v-container class="pa-0">
          <v-row>
            <v-col cols="12" sm="6">
              <v-list-item class="px-0 py-2">
                <v-list-item-title class="d-flex align-center">
                  <v-icon size="20" color="primary" class="mr-2"
                    >mdi-pound</v-icon
                  >
                  <span class="font-weight-bold text-subtitle-1"
                    >Mã đơn hàng</span
                  >
                </v-list-item-title>
                <v-list-item-subtitle
                  class="text-body-1 font-weight-medium primary-text"
                >
                  {{ selectedOrder.order_code }}
                </v-list-item-subtitle>
              </v-list-item>
              <v-list-item class="px-0 py-2">
                <v-list-item-title class="d-flex align-center">
                  <v-icon size="20" color="primary" class="mr-2"
                    >mdi-account</v-icon
                  >
                  <span class="font-weight-bold text-subtitle-1"
                    >Khách hàng</span
                  >
                </v-list-item-title>
                <v-list-item-subtitle class="text-body-1">
                  {{ selectedOrder.user?.name || "N/A" }}
                </v-list-item-subtitle>
              </v-list-item>
              <v-list-item class="px-0 py-2">
                <v-list-item-title class="d-flex align-center">
                  <v-icon size="20" color="primary" class="mr-2"
                    >mdi-calendar</v-icon
                  >
                  <span class="font-weight-bold text-subtitle-1">Ngày đặt</span>
                </v-list-item-title>
                <v-list-item-subtitle class="text-body-1">
                  {{
                    selectedOrder
                      ? new Date(selectedOrder.created_at).toLocaleDateString(
                          "vi-VN",
                          { day: "2-digit", month: "2-digit", year: "numeric" }
                        )
                      : "N/A"
                  }}
                </v-list-item-subtitle>
              </v-list-item>
            </v-col>
            <v-col cols="12" sm="6">
              <v-list-item class="px-0 py-2">
                <v-list-item-title class="d-flex align-center">
                  <v-icon size="20" color="primary" class="mr-2"
                    >mdi-currency-usd</v-icon
                  >
                  <span class="font-weight-bold text-subtitle-1"
                    >Tổng tiền</span
                  >
                </v-list-item-title>
                <v-list-item-subtitle
                  class="text-body-1 font-weight-bold error-text"
                >
                  {{ formatVND(selectedOrder.total_amount) }}
                </v-list-item-subtitle>
              </v-list-item>
            </v-col>
          </v-row>
        </v-container>

        <!-- Order Details Table -->
        <h6 class="text-h6 font-weight-bold mt-6 mb-3">Chi tiết sản phẩm</h6>
        <v-table density="comfortable" class="rounded-lg elevation-1">
          <thead class="bg-grey-lighten-4">
            <tr>
              <th class="text-left text-subtitle-2 font-weight-bold">Ảnh</th>
              <th class="text-left text-subtitle-2 font-weight-bold">
                Tên sản phẩm
              </th>
              <th class="text-left text-subtitle-2 font-weight-bold">Giá</th>
              <th class="text-left text-subtitle-2 font-weight-bold">
                Số lượng
              </th>
              <th class="text-left text-subtitle-2 font-weight-bold">
                Thành tiền
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in selectedOrder.order_details" :key="item.id">
              <td class="text-center">
                <v-img
                  :src="storageUrl + item.product?.image"
                  alt="Ảnh sản phẩm"
                  width="50"
                  height="50"
                  aspect-ratio="1"
                  cover
                  class="rounded-sm"
                ></v-img>
              </td>
              <td>{{ item.product?.product_name || "N/A" }}</td>
              <td>{{ formatVND(item.unit_price) }}</td>
              <td>{{ item.quantity }}</td>
              <td class="font-weight-medium primary-text">
                {{ formatVND(item.subtotal) }}
              </td>
            </tr>
          </tbody>
        </v-table>
      </v-card-text>

      <!-- Actions -->
      <v-card-actions class="pa-6 pt-0">
        <v-spacer />
        <v-btn color="primary" variant="flat" @click="closeModal" class="px-6">
          Đóng
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { defineProps, defineEmits, computed } from "vue";
import { formatVND } from "@/utils/formatCurrency";
import {
  mdiClose,
  mdiReceipt,
  mdiPound,
  mdiAccount,
  mdiCalendar,
  mdiCurrencyUsd,
  mdiListStatus,
} from "@mdi/js";

const props = defineProps({
  selectedOrder: Object,
  modelValue: Boolean,
});

const emit = defineEmits(["update:modelValue"]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const closeModal = () => {
  emit("update:modelValue", false);
};

const storageUrl = import.meta.env.VITE_STORAGE_URL;

const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case "completed":
      return "success";
    case "pending":
      return "warning";
    case "cancelled":
      return "error";
    default:
      return "info";
  }
};
</script>

<style scoped>
.primary-text {
  color: #1976d2; /* Vuetify primary color */
}
.error-text {
  color: #d32f2f; /* Vuetify error color */
}
</style>
