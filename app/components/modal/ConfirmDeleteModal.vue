<template>
  <v-dialog v-model="dialogVisible" max-width="450" persistent>
    <v-card class="delete-modal-card">
      <v-toolbar color="error" dark>
        <v-toolbar-title class="font-weight-bold text-white">
          <!-- <svg-icon type="mdi" :path="mdiAlertCircle" color="red" class="mr-3" /> -->
          {{ title }}
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon @click="cancelAction">
          <v-icon :icon="mdiClose" color="white"></v-icon>
        </v-btn>
      </v-toolbar>

      <v-card-text class="py-5 text-center">
        <svg-icon type="mdi" :path="mdiTrashCan" color="red" size="64" class="mb-3" />
        <p class="text-subtitle-1 text-grey-darken-3">{{ message }}</p>
      </v-card-text>

      <v-divider></v-divider>

      <v-card-actions class="d-flex justify-end pa-4">
        <v-btn
          color="grey-darken-1"
          variant="text"
          class="text-none"
          @click="cancelAction"
        >
          {{ cancelText }}
        </v-btn>
        <v-btn
          color="error"
          variant="flat"
          class="text-none"
          @click="confirmAction"
        >
          {{ confirmText }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { computed } from "vue";
import { mdiAlertCircle, mdiClose, mdiTrashCan } from "@mdi/js";

const props = defineProps({
  visible: { type: Boolean, required: true },
  title: { type: String, default: "Xác nhận xóa" },
  message: { type: String, default: "Bạn có chắc chắn muốn xóa mục này không?" },
  confirmText: { type: String, default: "Xóa" },
  cancelText: { type: String, default: "Hủy" },
});

const emit = defineEmits(["confirm", "cancel", "update:visible"]);

// Use a computed property for v-model to manage dialog visibility
const dialogVisible = computed({
  get: () => props.visible,
  set: (value) => emit("update:visible", value),
});

const confirmAction = () => {
  emit("confirm");
  dialogVisible.value = false; // Hide the dialog after action
};

const cancelAction = () => {
  emit("cancel");
  dialogVisible.value = false; // Hide the dialog after action
};
</script>

<style scoped>
.delete-modal-card {
  border: 2px solid var(--v-theme-error);
}
</style>