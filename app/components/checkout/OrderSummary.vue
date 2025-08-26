<template>
  <v-card class="checkout-card elevation-6 rounded-xl">
    <v-card-title class="panel pa-4 text-white text-h6 font-weight-bold">
      Đơn hàng của bạn
    </v-card-title>
    <v-card-text class="pa-6">
      <v-row v-if="cartItems.length === 0" class="text-center text-grey-darken-1 my-4">
        <v-col>
          Không có sản phẩm nào trong đơn hàng.
        </v-col>
      </v-row>
      <div v-else class="product-list-container">
        <v-list class="pa-0">
          <v-list-item
            v-for="(item, index) in cartItems"
            :key="index"
            class="py-4"
          >
            <v-row no-gutters class="align-center">
              <v-col cols="8" class="d-flex align-center">
                <v-avatar size="60" class="rounded-lg">
                  <v-img :src="item.image" alt="Product Image" />
                </v-avatar>
                <div class="ms-4 overflow-hidden">
                  <v-list-item-title class="text-subtitle-1 font-weight-bold text-truncate">{{ item.product_name }}</v-list-item-title>
                  <v-list-item-subtitle class="text-body-2 text-grey-darken-1">Số lượng: {{ item.quantity }}</v-list-item-subtitle>
                </div>
              </v-col>
              <v-col cols="4" class="text-right">
                <div class="text-success font-weight-bold text-subtitle-1">
                  {{ formatVND(item.price * item.quantity) }}
                </div>
              </v-col>
            </v-row>
          </v-list-item>
        </v-list>
      </div>
      <v-divider class="my-4"></v-divider>
      <div class="d-flex justify-space-between align-center">
        <v-card-title class="pa-0 text-h6 font-weight-bold text-grey-darken-2">Tổng cộng:</v-card-title>
        <div class="text-h6 font-weight-bold text-success">{{ formatVND(totalPrice) }}</div>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { computed } from 'vue';
import { formatVND } from "@/utils/formatCurrency";

const props = defineProps({
  cartItems: {
    type: Array,
    required: true,
  },
});

const totalPrice = computed(() => {
  return props.cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
});
</script>

<style scoped>
.panel{
  background: linear-gradient(90deg, #4a90e2, #7b2cbf) !important;
}
.checkout-card {
  transition: box-shadow 0.3s ease;
}

.checkout-card:hover {
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.product-list-container {
  max-height: 400px;
  overflow-y: auto;
}
</style>