<template>
  <v-dialog v-model="isOpen" max-width="900" persistent>
    <v-card class="product-modal">
      <v-toolbar color="surface" flat density="compact">
        <v-toolbar-title class="text-h6 font-weight-bold text-grey-darken-3">
          Chi tiết sản phẩm
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-icon
          class="cursor-pointer text-gray-600 hover:text-red-500 transition mr-3"
          @click="closeModal"
        >
          mdi-close
        </v-icon>
      </v-toolbar>
      <v-divider></v-divider>

      <v-card-text class="pa-6">
        <v-row>
          <v-col cols="12" md="6" class="d-flex justify-center align-center">
            <v-card elevation="0" class="image-card">
              <v-img
                :src="imageUrl"
                alt="Product Image"
                class="rounded-lg product-image"
                :class="{ 'no-image': !product?.image }"
                width="350"
                height="350"
                cover
              />
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <h3 class="text-h4 font-weight-bold text-blue-grey-darken-4 mb-3">
              {{ product?.product_name || "Không có tên" }}
            </h3>

            <v-chip
              color="blue-grey-darken-1"
              variant="outlined"
              class="text-uppercase mb-4"
              size="small"
              label
            >
              {{ product?.category_name || "Chưa phân loại" }}
            </v-chip>

            <v-card
              variant="flat"
              class="pa-4 bg-grey-lighten-4 rounded-lg mb-4"
            >
              <div class="d-flex justify-space-between align-baseline mb-2">
                <span
                  class="text-subtitle-1 font-weight-bold text-grey-darken-3"
                  >Giá:</span
                >
                <span class="text-h5 font-weight-bold text-green-darken-2">
                  {{ formatVND(product?.price) }}
                </span>
              </div>
              <div class="d-flex justify-space-between align-baseline">
                <span
                  class="text-subtitle-1 font-weight-bold text-grey-darken-3"
                  >Kho:</span
                >
                <span class="text-h6 font-weight-bold text-red-darken-2">
                  {{ product?.quantity || 0 }}
                </span>
              </div>
            </v-card>

            <v-divider class="my-4"></v-divider>

            <div class="description-section">
              <p class="font-weight-medium text-subtitle-1 text-grey-darken-3">
                Mô tả sản phẩm
              </p>
              <p class="text-body-2 text-grey-darken-1">
                {{ product?.description || "Không có mô tả chi tiết." }}
              </p>
            </div>

            <div v-if="product?.attributes?.length" class="mt-4">
              <p class="font-weight-medium text-subtitle-1 text-grey-darken-3">
                Thông số kỹ thuật
              </p>
              <div class="d-flex flex-wrap ga-2 mt-2">
                <v-chip
                  v-for="attr in product.attributes"
                  :key="attr.id"
                  variant="flat"
                  color="blue-grey-lighten-4"
                  size="small"
                  label
                >
                  <span class="font-weight-medium">
                    {{ attr.attribute_name }}:
                  </span>
                  &nbsp;{{ attr.value }}
                </v-chip>
              </div>
            </div>

            <v-divider class="my-4"></v-divider>

            <v-row class="mb-2" justify="center" align="center">
              <v-col cols="12">
                <v-text-field
                  label="Số lượng"
                  v-model.number="quantity"
                  type="number"
                  :min="1"
                  :max="product?.quantity || 1"
                  :disabled="!product?.quantity"
                  variant="outlined"
                  density="compact"
                  hide-details
                  class="centered-input"
                  style="max-width: 200px; margin: auto"
                ></v-text-field>
                <p
                  v-if="quantityError"
                  class="text-error text-caption mt-2 text-center"
                >
                  {{ quantityError }}
                </p>
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" sm="7">
                <v-btn
                  color="primary"
                  :disabled="!product?.quantity || quantityError.length > 0"
                  size="large"
                  block
                  class="text-none"
                  @click="addToCart"
                >
                  <v-icon left>mdi-cart-plus</v-icon>
                  Thêm vào giỏ hàng
                </v-btn>
              </v-col>
              <v-col cols="12" sm="5">
                <v-btn
                  color="success"
                  :disabled="!product?.quantity || quantityError.length > 0"
                  size="large"
                  block
                  class="text-none"
                  @click="buyNow"
                >
                  <v-icon left>mdi-lightning-bolt</v-icon>
                  Mua ngay
                </v-btn>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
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
  </v-dialog>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { formatVND } from "@/utils/formatCurrency";
import SuccessModal from "../modal/SuccessModal.vue";
import ErrorModal from "../modal/ErrorModal.vue";
import { addCartItem } from "~/services/cartService";
import { useRouter } from "vue-router";
import { mdiClose, mdiCartPlus, mdiLightningBolt } from "@mdi/js";

const router = useRouter();
const props = defineProps({
  product: { type: Object, default: null },
  imageUrl: { type: String, required: true },
  modelValue: { type: Boolean, required: true },
});
const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});
// State
const successModalVisible = ref(false);
const successModalTitle = ref("");
const successModalMessage = ref("");
const errorModalVisible = ref(false);
const errorModalTitle = ref("");
const errorModalMessage = ref("");
const emit = defineEmits(["add-to-cart", "buy-now"]);
const quantity = ref(1);

// Watch để reset quantity khi product thay đổi
watch(
  () => props.product,
  (newProduct) => {
    if (newProduct) {
      quantity.value = newProduct.quantity > 0 ? 1 : 0;
    }
  },
  { immediate: true }
);

// Computed property để tính toán lỗi số lượng
const quantityError = computed(() => {
  if (!props.product?.quantity || props.product?.quantity <= 0) {
    return "Sản phẩm đã hết hàng.";
  }
  if (quantity.value < 1) {
    return "Số lượng phải lớn hơn 0.";
  }
  if (quantity.value > props.product.quantity) {
    return `Số lượng không được vượt quá ${props.product.quantity}.`;
  }
  return "";
});

// Hàm đóng modal
const closeModal = () => {
  isOpen.value = false;
};

// Hàm xử lý thêm vào giỏ hàng
const addToCart = async () => {
  console.log("Được gọi");
  if (!quantityError.value) {
    try {
      await addCartItem(props.product.uuid, quantity.value);
      successModalTitle.value = "Thành công";
      successModalMessage.value = "Sản phẩm đã được thêm vào giỏ hàng.";
      successModalVisible.value = true;
    } catch (error) {
      errorModalTitle.value = "Thông báo lỗi";
      if (error.response && error.response.status === 400) {
        errorModalMessage.value = error.response.data.message;
      } else {
        errorModalMessage.value = "Có lỗi xảy ra, vui lòng thử lại.";
      }
      errorModalVisible.value = true;
    }
  }
};

// Hàm xử lý mua ngay
const buyNow = () => {
  if (!quantityError.value) {
    const productData = {
      product_uuid: props.product.uuid,
      productName: props.product.product_name,
      price: props.product.price,
      quantity: quantity.value,
      image: props.imageUrl,
    };
    closeModal(); // Đóng modal
    router.push({
      path: "/checkout",
      query: { items: JSON.stringify([productData]) },
    });
  }
};
</script>

<style scoped>
.product-modal {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.image-card {
  border-radius: 16px;
  border: 1px solid #e0e0e0;
}

.product-image {
  object-fit: contain;
  transition: transform 0.3s ease-in-out;
}

.product-image:hover {
  transform: scale(1.05);
}

.no-image {
  background-color: #f5f5f5;
  border: 1px dashed #ccc;
}
</style>
