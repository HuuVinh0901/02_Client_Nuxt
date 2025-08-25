<template>
  <v-dialog
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    max-width="600"
    persistent
  >
    <v-card class="pa-4" elevation="4" rounded="lg">
      <!-- Header -->
      <v-card-title class="d-flex align-center justify-space-between pa-6 pb-4">
        <v-toolbar-title class="text-h6 font-weight-bold text-grey-darken-3">
          Thông tin người dùng
        </v-toolbar-title>
      </v-card-title>

      <v-divider class="mb-4" />

      <!-- Content -->
      <v-card-text class="px-6 py-0">
        <v-container v-if="selectedUser" class="pa-0">
          <v-row align="center" class="mb-4">
            <!-- Avatar -->
            <v-col cols="auto">
              <v-avatar size="64" class="mr-4">
                <v-img :src="defaultAvatar" alt="User Avatar"></v-img>
              </v-avatar>
            </v-col>
            <!-- User Name and Name -->
            <v-col>
              <v-list density="comfortable" class="bg-transparent">
                <v-list-item class="px-0 py-2">
                  <v-list-item-title class="d-flex align-center">
                    <v-icon size="20" color="primary" class="mr-3"
                      >mdi-account</v-icon
                    >
                    <span class="font-weight-medium"
                      >Tên: {{ selectedUser.name || "N/A" }}</span
                    >
                  </v-list-item-title>
                </v-list-item>
                <v-list-item class="px-0 py-2">
                  <v-list-item-title class="d-flex align-center">
                    <v-icon size="20" color="primary" class="mr-3"
                      >mdi-account-circle</v-icon
                    >
                    <span class="font-weight-medium"
                      >User name: {{ selectedUser.user_name || "N/A" }}</span
                    >
                  </v-list-item-title>
                </v-list-item>
                <v-list-item class="px-0 py-2">
                  <v-list-item-title class="d-flex align-center">
                    <v-icon size="20" color="primary" class="mr-3"
                      >mdi-email</v-icon
                    >
                    <span class="font-weight-medium"
                      >Email: {{ selectedUser.email || "N/A" }}</span
                    >
                  </v-list-item-title>
                  <v-list-item-subtitle class="mt-1"> </v-list-item-subtitle>
                </v-list-item>
                <v-list-item class="px-0 py-2">
                  <v-list-item-title class="d-flex align-center">
                    <v-icon size="20" color="primary" class="mr-3"
                      >mdi-account-tie</v-icon
                    >
                    <span class="font-weight-medium"
                      >Chức vụ:
                      {{
                        selectedUser.role
                          ? selectedUser.role
                          : "N/A"
                      }}</span
                    >
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-col>
          </v-row>

          <!-- User Details -->
        </v-container>

        <!-- No Data -->
        <v-container v-else class="text-center py-8">
          <v-icon size="48" color="grey-lighten-1" class="mb-3"
            >mdi-account-off</v-icon
          >
          <p class="text-body-1 text-medium-emphasis">
            Không có dữ liệu người dùng
          </p>
        </v-container>
      </v-card-text>

      <!-- Actions -->
      <v-card-actions class="pa-4 pt-0">
        <v-spacer />
        <v-btn
          class="text-none text-subtitle-1"
          color="#5865f2"
          variant="flat"
          @click="$emit('update:modelValue', false)"
        >
          Đóng
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";
import defaultAvatar from "@/assets/images/default-avatar.png";
defineProps({
  selectedUser: {
    type: Object,
    default: null,
  },
  modelValue: {
    type: Boolean,
    required: true,
  },
});

defineEmits(["update:modelValue"]);
</script>

<style scoped>
.primary-text {
  color: #1976d2; /* Vuetify primary color */
}
</style>
