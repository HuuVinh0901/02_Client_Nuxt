<template>
  <v-dialog v-model="dialogVisible" max-width="500" persistent>
    <v-card class="success-modal-card">
      <v-toolbar color="success" dark>
        <v-toolbar-title class="font-weight-bold text-white">
          {{ title }}
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon @click="closeModal">
          <v-icon :icon="mdiClose" color="white"></v-icon>
        </v-btn>
      </v-toolbar>

      <v-card-text class="py-5 text-center">
        <svg-icon type="mdi" :path="mdiCheckCircle" size="80" class="mb-3" color="green" />
        <p class="text-h6 text-grey-darken-3">{{ message }}</p>
      </v-card-text>

      <v-card-actions class="justify-center pa-4">
        <v-btn color="success" variant="flat" @click="closeModal" class="px-6">
          Đóng
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { computed } from "vue";
import { mdiCheckCircle, mdiClose } from "@mdi/js";

const props = defineProps({
  title: { type: String, default: "Thành công" },
  message: { type: String, default: "Hoàn thành thành công!" },
  visible: { type: Boolean, default: false },
});

const emit = defineEmits(["update:visible"]);

const dialogVisible = computed({
  get: () => props.visible,
  set: (value) => emit("update:visible", value),
});

const closeModal = () => {
  emit("update:visible", false);
};
</script>

<style scoped>
.success-modal-card {
  border: 2px solid var(--v-theme-success);
}
</style>
