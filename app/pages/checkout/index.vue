<template>
  <v-container class="my-5">
    <v-row justify="center">
      <v-col cols="12" md="10" lg="8">
        <h2 class="text-center mb-6 text-h4 font-weight-bold text-primary">
          Thanh toán
        </h2>
        <v-row>
          <v-col cols="12" lg="6">
            <CustomerInfoForm
              v-model:customer-info="customerInfo"
              ref="customerForm"
            />
          </v-col>

          <v-col cols="12" lg="6">
            <OrderSummary :cart-items="cartItems" />
            <v-btn
              color="success"
              class="w-100 mt-4 rounded-lg"
              :disabled="cartItems.length === 0 || loading"
              @click="handlePayment"
              prepend-icon="mdi-credit-card"
              size="large"
              :loading="loading"
            >
              Thanh toán
            </v-btn>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <SuccessModal
      v-model:visible="successModalVisible"
      :title="successModalTitle"
      :message="successModalMessage"
    />
    <ErrorModal
      v-model:visible="errorModalVisible"
      :title="errorModalTitle"
      :message="errorModalMessage"
    />
  </v-container>
</template>

<script setup>
definePageMeta({
  // middleware: "auth",
  requiresAuth: true,
});
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { createOrder } from "@/services/orderService";

import CustomerInfoForm from "@/components/checkout/CustomerInfoForm.vue";
import OrderSummary from "@/components/checkout/OrderSummary.vue";
import SuccessModal from "@/components/modal/SuccessModal.vue";
import ErrorModal from "@/components/modal/ErrorModal.vue";

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const loading = ref(false);
// State
const customerInfo = ref({
  name: auth.user?.name || "",
  phone: "",
  address: "",
  note: "",
});

const cartItems = ref([]);
const customerForm = ref(null); // Tạo một ref để truy cập component con

const successModalVisible = ref(false);
const successModalTitle = ref("");
const successModalMessage = ref("");
const errorModalVisible = ref(false);
const errorModalTitle = ref("");
const errorModalMessage = ref("");

// Bỏ isFormValid và isFormValidComputed vì không còn cần thiết

// Methods
const handlePayment = async () => {
  // Xác thực form của component con trước khi thực hiện thanh toán
  const { valid } = await customerForm.value.validateForm();

  if (!valid || cartItems.value.length === 0) {
    return;
  }
  loading.value = true;
  try {
    const payload = {
      address: customerInfo.value.address,
      phone: customerInfo.value.phone,
      products: cartItems.value.map((item) => ({
        uuid: item.product_uuid,
        quantity: item.quantity,
        unit_price: item.price,
      })),
    };

    await createOrder(payload);
    showSuccessModal();
    resetForm();
    redirectHome();
  } catch (error) {
    showErrorModal(error);
  } finally {
    loading.value = false;
  }
};

const showSuccessModal = () => {
  successModalTitle.value = "Thanh toán thành công";
  successModalMessage.value = "Cảm ơn bạn đã đặt hàng!";
  successModalVisible.value = true;
};

const showErrorModal = (error) => {
  console.error("Lỗi khi tạo đơn hàng:", error);
  errorModalTitle.value = "Lỗi thanh toán";
  errorModalMessage.value =
    error.response?.data?.message ||
    "Có lỗi xảy ra trong quá trình thanh toán. Vui lòng thử lại.";
  errorModalVisible.value = true;
};

const resetForm = () => {
  customerInfo.value = {
    name: auth.user?.name,
    phone: "",
    address: "",
    note: "",
  };
  cartItems.value = [];
};

const redirectHome = () => {
  setTimeout(() => router.push("/"), 2000);
};

onMounted(() => {
  if (route.query.items) {
    try {
      cartItems.value = JSON.parse(route.query.items);
    } catch (error) {
      console.error("Lỗi khi parse dữ liệu items:", error);
      showErrorModal("Không thể tải dữ liệu đơn hàng.");
    }
  }
});
</script>
