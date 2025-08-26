<script setup>
definePageMeta({
  // middleware: "auth",
  requiresAuth: true,
});
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getCartWithDetails, deleteCartItem } from "@/services/cartService";

import CartItem from "@/components/cart/CartItem.vue";
import CartSummary from "@/components/cart/CartSummary.vue";
import CartPagination from "@/components/cart/CartPagination.vue";
import ConfirmDeleteModal from "@/components/modal/ConfirmDeleteModal.vue";
import SuccessModal from "@/components/modal/SuccessModal.vue";
import ErrorModal from "@/components/modal/ErrorModal.vue";

const config = useRuntimeConfig();
const defaultImage = "/images/default-product.png";
const loading = ref(true);
const cartItems = ref([]);
const currentPage = ref(1);
const itemsPerPage = ref(8);
const router = useRouter();
const confirmDeleteModalVisible = ref(false);
const deletingUser = ref(null);
const successModalVisible = ref(false);
const successTitle = ref("");
const successMessage = ref("");
const errorModalVisible = ref(false);
const errorTitle = ref("");
const errorMessage = ref("");
const selectedItems = ref(new Set());

const fetchCartData = async () => {
  try {
    const response = await getCartWithDetails();
    if (response) {
      cartItems.value = response.items.map((item) => ({
        id: item.id,
        product_uuid: item.product.uuid,
        product_name: item.product.product_name,
        price: parseFloat(item.price),
        quantity: item.quantity,
        image: item.product.image
          ? `${config.public.imageStorage}${item.product.image}`
          : defaultImage,
      }));
    }
  } catch (error) {
    console.error("Lỗi khi lấy dữ liệu giỏ hàng:", error);
    cartItems.value = [];
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchCartData();
});

const totalSelectedPrice = computed(() => {
  let total = 0;
  selectedItems.value.forEach((id) => {
    const item = cartItems.value.find((i) => i.id === id);
    if (item) {
      total += item.price * item.quantity;
    }
  });
  return total;
});

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  return cartItems.value.slice(start, start + itemsPerPage.value);
});

const totalPages = computed(() =>
  Math.ceil(cartItems.value.length / itemsPerPage.value)
);

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
  }
};

const prevPage = () => goToPage(currentPage.value - 1);
const nextPage = () => goToPage(currentPage.value + 1);

const updateQuantity = (id, newQuantity) => {
  const item = cartItems.value.find((i) => i.id === id);
  if (item && newQuantity > 0) {
    item.quantity = newQuantity;
  }
};

const openDeleteModal = (item) => {
  deletingUser.value = item;
  confirmDeleteModalVisible.value = true;
};

const confirmDelete = async () => {
  if (!deletingUser.value) return;
  try {
    loading.value = true;
    await deleteCartItem(deletingUser.value.id);
    selectedItems.value.delete(deletingUser.value.id);
    cartItems.value = cartItems.value.filter(
      (item) => item.id !== deletingUser.value.id
    );
    successTitle.value = "Xóa sản phẩm thành công";
    successMessage.value = `${deletingUser.value.product_name} đã được xóa khỏi giỏ hàng.`;
    successModalVisible.value = true;
    confirmDeleteModalVisible.value = false;
    deletingUser.value = null;
  } catch (error) {
    errorTitle.value = "Lỗi xóa sản phẩm";
    errorMessage.value = "Có lỗi xảy ra khi xóa sản phẩm. Vui lòng thử lại.";
    errorModalVisible.value = true;
  } finally {
    loading.value = false;
  }
};

const toggleItemSelection = (id) => {
  if (selectedItems.value.has(id)) {
    selectedItems.value.delete(id);
  } else {
    selectedItems.value.add(id);
  }
};

const toggleSelectAll = () => {
  const allIdsOnPage = new Set(paginatedItems.value.map((item) => item.id));
  if (selectedItems.value.size === allIdsOnPage.size) {
    allIdsOnPage.forEach((id) => selectedItems.value.delete(id));
  } else {
    allIdsOnPage.forEach((id) => selectedItems.value.add(id));
  }
};

const handleCheckout = () => {
  const selectedProducts = cartItems.value.filter((item) =>
    selectedItems.value.has(item.id)
  );
  if (selectedProducts.length > 0) {
    router.push({
      path: "/checkout",
      query: { items: JSON.stringify(selectedProducts) },
    });
  } else {
    errorTitle.value = "Chưa chọn sản phẩm";
    errorMessage.value = "Vui lòng chọn ít nhất một sản phẩm!";
    errorModalVisible.value = true;
  }
};
</script>

<template>
  <v-container class="py-4">
    <v-row align="center" class="mt-2">
      <v-col>
        <h2 class="text-h4 font-weight-bold">Giỏ hàng của bạn</h2>
      </v-col>
      <v-col class="text-end">
        <v-btn
          class="text-none text-subtitle-1"
          color="#5865f2"
          variant="flat"
          @click="handleCheckout"
        >
          <v-icon left>mdi-cart-check</v-icon>
          Thanh toán
        </v-btn>
      </v-col>
    </v-row>

    <v-progress-circular
      v-if="loading"
      indeterminate
      color="primary"
      size="64"
      class="mx-auto my-5"
    ></v-progress-circular>

    <v-row v-else>
      <v-col v-if="cartItems.length > 0" cols="12" class="mb-1">
        <v-checkbox
          label="Chọn tất cả"
          v-model="selectAll"
          @change="toggleSelectAll"
          :indeterminate="
            selectedItems.size > 0 && selectedItems.size < paginatedItems.length
          "
          color="primary"
        ></v-checkbox>
      </v-col>
      <v-col
        v-for="item in paginatedItems"
        :key="item.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <cart-item
          :item="item"
          :selected="selectedItems.has(item.id)"
          @update:quantity="updateQuantity"
          @update:selected="toggleItemSelection(item.id)"
          @delete="openDeleteModal"
        />
      </v-col>
    </v-row>

    <v-row
      v-if="!loading && cartItems.length === 0"
      justify="center"
      class="my-5"
    >
      <v-col cols="12" class="text-center">
        <p class="text-h5 text-grey">Giỏ hàng của bạn đang trống.</p>
        <v-btn outlined color="primary" to="/shop">Tiếp tục mua sắm</v-btn>
      </v-col>
    </v-row>

    <cart-summary
      v-if="!loading && cartItems.length > 0"
      :total="totalSelectedPrice"
      class="mt-4"
    />

    <cart-pagination
      v-if="totalPages > 1"
      :current-page="currentPage"
      :total-pages="totalPages"
      @prev="prevPage"
      @next="nextPage"
      @go-to="goToPage"
      class="mt-4"
    />

    <confirm-delete-modal
      v-model:visible="confirmDeleteModalVisible"
      title="Xác nhận xóa"
      message="Bạn có chắc muốn xóa sản phẩm này không?"
      @confirm="confirmDelete"
    />
    <success-modal
      v-model:visible="successModalVisible"
      :title="successTitle"
      :message="successMessage"
    />
    <error-modal
      v-model:visible="errorModalVisible"
      :title="errorTitle"
      :message="errorMessage"
    />
  </v-container>
</template>

<style scoped>
.v-card {
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
}

.v-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}
</style>
