<template>
  <v-dialog
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    max-width="500"
  >
    <v-card>
      <v-card-title class="d-flex justify-space-between align-center pt-4">
        <span class="text-h6 font-weight-bold"
          >Cập nhật thông tin người dùng</span
        >
        <svg-icon
          type="mdi"
          :path="mdiClose"
          class="cursor-pointer text-gray-600 hover:text-red-500 transition mr-3"
          @click="$emit('update:modelValue', false)"
        />
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text>
        <v-form @submit.prevent="$emit('submitEditUser')">
          <v-text-field
            label="Tên"
            v-model="editUserData.name"
            :error-messages="formErrors.name ? formErrors.name[0] : ''"
            required
            class="mb-4"
            variant="outlined"
          ></v-text-field>
          <v-text-field
            label="User name"
            v-model="editUserData.user_name"
            :error-messages="
              formErrors.user_name ? formErrors.user_name[0] : ''
            "
            required
            class="mb-4"
            variant="outlined"
          ></v-text-field>
          <v-text-field
            label="Email"
            v-model="editUserData.email"
            :error-messages="formErrors.email ? formErrors.email[0] : ''"
            type="email"
            required
            class="mb-4"
            variant="outlined"
          ></v-text-field>
          <v-select
            v-if="canEditAll"
            label="Vai trò"
            v-model="editUserData.role_id"
            :items="roles"
            item-title="name"
            item-value="id"
            :error-messages="formErrors.role_id ? formErrors.role_id[0] : ''"
            required
            class="mb-4"
            variant="outlined"
          />
        </v-form>
      </v-card-text>
      <v-card-actions class="d-flex justify-end ma-2">
        <v-btn
          color="secondary"
          variant="text"
          class="text-none"
          @click="$emit('update:modelValue', false)"
        >
          Hủy
        </v-btn>
        <v-btn
          color="primary"
          variant="elevated"
          class="text-none"
          @click="$emit('submitEditUser')"
        >
          Lưu
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";
import { mdiClose } from "@mdi/js";

const props = defineProps({
  editUserData: {
    type: Object,
    default: () => ({ name: "", user_name: "", email: "", role_id: null }),
  },
  formErrors: {
    type: Object,
    default: () => ({}),
  },
  roles: {
    type: Array,
    default: () => [],
  },
  modelValue: {
    type: Boolean,
    required: true,
  },
  canEditAll: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["submitEditUser", "update:modelValue"]);
</script>
