<template>
  <v-dialog v-model="isOpen" max-width="900" persistent>
    <v-card>
      <v-toolbar color="surface" flat density="compact">
        <v-toolbar-title class="text-h6 font-weight-bold text-grey-darken-3">
          Cập nhật sản phẩm: {{ product?.product_name }}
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

      <v-form @submit.prevent="$emit('save')">
        <v-card-text class="pa-6 modal-body">
          <v-row class="mb-3">
            <v-col cols="12" class="d-flex flex-column align-center">
              <v-card class="image-preview-card" elevation="2">
                <v-img
                  :src="imagePreview"
                  alt="Product Preview"
                  class="product-preview-image rounded-lg"
                  cover
                />
              </v-card>

              <v-row no-gutters class="mt-4" style="max-width: 60%">
                <v-col cols="12">
                  <v-btn
                    block
                    color="primary"
                    variant="outlined"
                    class="mt-2 text-none"
                    @click="triggerFileInput"
                  >
                    <v-icon left>mdi-camera-outline</v-icon>
                    Chọn ảnh
                  </v-btn>
                </v-col>
              </v-row>
              <input
                type="file"
                ref="fileInputRef"
                accept="image/*"
                class="d-none"
                @change="handleFileChange"
              />
            </v-col>
          </v-row>

          <v-divider class="my-4"></v-divider>

          <h6 class="mb-3 text-subtitle-1 font-weight-bold">
            Thông tin cơ bản
          </h6>
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                label="Số lượng"
                type="number"
                variant="outlined"
                density="compact"
                v-model.number="form.quantity"
                :min="0"
                :error-messages="formErrors.quantity"
                required
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                label="Giá (VND)"
                type="number"
                variant="outlined"
                density="compact"
                v-model.number="form.price"
                :min="0.01"
                :error-messages="formErrors.price"
                required
              />
            </v-col>
            <v-col cols="12">
              <v-textarea
                label="Mô tả"
                rows="4"
                variant="outlined"
                density="compact"
                v-model="form.description"
                :error-messages="formErrors.description"
              />
            </v-col>
          </v-row>

          <v-divider class="my-4"></v-divider>

          <h6 class="mb-3 text-subtitle-1 font-weight-bold">
            Đặc tính sản phẩm
          </h6>
          <v-row v-if="Object.keys(form.attributes).length">
            <v-col
              v-for="(attr, key) in form.attributes"
              :key="key"
              cols="12"
              md="6"
            >
              <v-text-field
                :label="attr.name"
                variant="outlined"
                density="compact"
                v-model="attr.value"
                :error-messages="formErrors[`attributes.${key}`]"
              />
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="d-flex justify-end pa-4">
          <v-btn
            color="grey-darken-1 text-none"
            variant="text"
            @click="closeModal"
          >
            Hủy
          </v-btn>

          <v-btn
            class="text-none text-subtitle-1"
            color="#5865f2"
            variant="flat"
            type="submit"
            :loading="props.loading"
            :disabled="props.loading"
          >
            Lưu thay đổi
          </v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>


<script setup>
import { ref, computed } from "vue";
import { mdiClose, mdiCameraOutline} from "@mdi/js";

const props = defineProps({
  product: { type: Object, default: null },
  form: { type: Object, required: true },
  formErrors: { type: Object, required: true },
  imagePreview: { type: String, required: true },
  modelValue: { type: Boolean, required: true },
  loading: { type: Boolean, default: false },
});

const emit = defineEmits(["save", "image-change", "update:modelValue"]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const fileInputRef = ref(null);
const newImageFile = ref(null);
const isNewImageSelected = ref(false);

const closeModal = () => {
  // Reset state khi đóng modal
  isNewImageSelected.value = false;
  newImageFile.value = null;
  isOpen.value = false;
};

const triggerFileInput = () => {
  fileInputRef.value.click();
};

const handleFileChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    isNewImageSelected.value = true;
    newImageFile.value = file;
    emit("image-change", event);
  }
};
</script>

<style scoped>
.modal-body {
  max-height: 70vh;
  overflow-y: auto;
}
.image-preview-card {
  width: 300px;
  height: 300px;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
}
.product-preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
