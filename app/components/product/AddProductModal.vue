<template>
  <v-dialog v-model="isOpen" max-width="900" persistent>
    <v-card>
      <v-toolbar color="surface" flat density="compact">
        <v-toolbar-title class="text-h6 font-weight-bold text-grey-darken-3">
          Thêm sản phẩm mới
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <svg-icon
          type="mdi"
          :path="mdiClose"
          class="cursor-pointer text-gray-600 hover:text-red-500 transition mr-3"
          @click="closeModal"
        />
      </v-toolbar>

      <v-divider></v-divider>

      <v-form @submit.prevent="$emit('save')">
        <v-card-text class="pa-6 modal-body">
          <v-row justify="center" class="mb-3">
            <v-col cols="12" class="d-flex flex-column align-center">
              <v-card class="image-preview-card" elevation="2">
                <v-img
                  :src="imagePreview"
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
                    class="mt-4 text-none"
                    style="max-width: 50%"
                    @click="triggerFileInput"
                  >
                    <svg-icon
                      type="mdi"
                      :path="mdiCameraOutline"
                      class="me-1"
                    />
                    Chọn ảnh sản phẩm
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

              <div v-if="formErrors.image" class="text-error text-caption mt-1">
                {{ formErrors.image[0] }}
              </div>
            </v-col>
          </v-row>

          <v-divider class="my-4"></v-divider>

          <v-row>
            <v-col cols="12" md="6">
              <v-select
                label="Danh mục"
                placeholder="-- Chọn danh mục --"
                variant="outlined"
                density="compact"
                :items="categories"
                item-title="category_name"
                item-value="id"
                :model-value="selectedCategoryId || null"
                @update:model-value="handleCategoryChange"
                :error-messages="formErrors.category_id"
                clearable
                required
                hide-details="auto"
                no-data-text="Không có dữ liệu"
              >
                <template v-slot:selection="{ item }">
                  {{ item.raw.category_name }}
                </template>
                <template v-slot:item="{ props, item }">
                  <v-list-item v-bind="props" :title="item.raw.category_name">
                  </v-list-item>
                </template>
              </v-select>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                label="Tên sản phẩm"
                placeholder="Nhập tên sản phẩm"
                variant="outlined"
                density="compact"
                v-model="form.product_name"
                :error-messages="formErrors.product_name"
                required
                hide-details="auto"
              />
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                label="Số lượng"
                placeholder="0"
                type="number"
                variant="outlined"
                density="compact"
                v-model.number="form.quantity"
                :min="0"
                :error-messages="formErrors.quantity"
                required
                hide-details="auto"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                label="Giá (VND)"
                placeholder="0"
                type="number"
                variant="outlined"
                density="compact"
                v-model.number="form.price"
                :min="0.01"
                :error-messages="formErrors.price"
                required
                hide-details="auto"
              />
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12">
              <v-textarea
                label="Mô tả"
                placeholder="Nhập mô tả sản phẩm..."
                rows="3"
                variant="outlined"
                density="compact"
                v-model="form.description"
                :error-messages="formErrors.description"
                hide-details="auto"
              />
            </v-col>
          </v-row>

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
                :placeholder="`Nhập ${attr.name.toLowerCase()}`"
                variant="outlined"
                density="compact"
                v-model="attr.value"
                :error-messages="formErrors[`attributes.${key}`]"
                hide-details="auto"
              />
            </v-col>
          </v-row>
          <v-alert
            v-else
            type="info"
            variant="tonal"
            density="compact"
            class="text-caption"
          >
            Hãy chọn danh mục để hiển thị đặc tính sản phẩm
          </v-alert>
        </v-card-text>

        <v-card-actions class="d-flex justify-end pa-4">
          <v-btn
            class="text-none"
            color="grey-darken-1"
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
            :disabled="!isFormValid || props.loading"
            :loading="props.loading"
          >
            Thêm sản phẩm
          </v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, computed } from "vue";
import { mdiClose, mdiCameraOutline } from "@mdi/js";

const props = defineProps({
  categories: { type: Array, required: true },
  form: { type: Object, required: true },
  formErrors: { type: Object, required: true },
  imagePreview: { type: String, required: true },
  selectedCategoryId: { type: [String, Number], default: null },
  modelValue: { type: Boolean, required: true },
  loading: { type: Boolean, default: false },
});

const emit = defineEmits([
  "save",
  "image-change",
  "category-change",
  "update:selectedCategoryId",
  "update:modelValue",
]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const fileInputRef = ref(null);

// Validation cho form
const isFormValid = computed(() => {
  return (
    props.form.product_name &&
    props.form.category_id &&
    props.form.quantity >= 0 &&
    props.form.price > 0
  );
});

const closeModal = () => {
  isOpen.value = false;
};

const triggerFileInput = () => {
  fileInputRef.value.click();
};

const handleFileChange = (event) => {
  emit("image-change", event);
};

const handleCategoryChange = (value) => {
  emit("update:selectedCategoryId", value);
  emit("category-change");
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