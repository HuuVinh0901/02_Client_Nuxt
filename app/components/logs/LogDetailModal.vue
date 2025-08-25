<template>
  <v-dialog v-model="isOpen" max-width="600" persistent>
    <v-card class="product-modal">
      <v-toolbar color="surface" flat density="compact">
        <v-toolbar-title class="text-h6 font-weight-bold text-grey-darken-3">
          Chi tiết Log
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <!-- <v-btn icon @click="closeModal">
          <v-icon color="grey-darken-3">mdi-close</v-icon>
        </v-btn> -->
      </v-toolbar>
      <v-divider></v-divider>

      <v-card-text class="pa-6" v-if="selectedLog">
        <v-list dense>
          <v-list-item class="px-0">
            <v-list-item-title class="font-weight-bold text-subtitle-1"
              >Người thực hiện:</v-list-item-title
            >
            <v-list-item-subtitle class="text-body-2">{{
              selectedLog.causer_name
                ? selectedLog.causer_name + " - ID: " + selectedLog.causer_id
                : "Hệ thống"
            }}</v-list-item-subtitle>
          </v-list-item>
          <v-list-item class="px-0">
            <v-list-item-title class="font-weight-bold text-subtitle-1"
              >Hành động:</v-list-item-title
            >
            <v-list-item-subtitle class="text-body-2">{{
              formatDescription(selectedLog.description)
            }}</v-list-item-subtitle>
          </v-list-item>
          <v-list-item v-if="selectedLog.subject_id" class="px-0">
            <v-list-item-title class="font-weight-bold text-subtitle-1"
              >Đối tượng:</v-list-item-title
            >
            <v-list-item-subtitle class="text-body-2"
              >{{ shortSubject(selectedLog.subject_type) }} (ID:
              {{ selectedLog.subject_id || "-" }})</v-list-item-subtitle
            >
          </v-list-item>
        </v-list>

        <div v-if="selectedLog.properties" class="mt-4">
          <h6 class="text-subtitle-1 font-weight-bold text-grey-darken-3">
            Chi tiết thay đổi
          </h6>
          <v-sheet class="bg-grey-lighten-4 pa-3 rounded-lg mt-2">
            <pre class="overflow-auto text-body-2">{{
              JSON.stringify(selectedLog.properties, null, 2)
            }}</pre>
          </v-sheet>
        </div>
      </v-card-text>

      <v-divider></v-divider>

      <v-card-actions class="pa-4 d-flex justify-end">
        <v-btn color="secondary" variant="elevated" @click="closeModal"
          >Đóng</v-btn
        >
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { computed, defineProps, defineEmits } from "vue";
import { mdiClose } from "@mdi/js";

const props = defineProps({
  selectedLog: Object,
  formatDescription: Function,
  shortSubject: Function,
  modelValue: Boolean,
});
const emit = defineEmits(["update:modelValue"]);
const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const closeModal = () => {
  isOpen.value = false;
};
</script>

<style scoped>
.product-modal {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}
</style>
