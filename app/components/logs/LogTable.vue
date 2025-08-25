<template>
  <div>
    <v-card class="elevation-4">
      <v-table v-if="logs.length > 0 && !loading" hover>
        <thead class="bg-blue-grey-lighten-5">
          <tr>
            <th class="text-left text-uppercase font-weight-bold">STT</th>
            <th class="text-left text-uppercase font-weight-bold">
              Người thực hiện
            </th>
            <th class="text-left text-uppercase font-weight-bold">Hành động</th>
            <th class="text-left text-uppercase font-weight-bold">Thời gian</th>
            <th class="text-left text-uppercase font-weight-bold">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(log, index) in logs" :key="log.id">
            <td>{{ (meta.current_page - 1) * meta.per_page + index + 1 }}</td>
            <td>
              <div class="user-info">
                <span v-if="log.causer_name" class="user-name">{{
                  log.causer_name
                }}</span>
                <span v-if="log.causer_id" class="user-id">
                  - ID: {{ log.causer_id }}</span
                >
                <span v-else class="system-text">Hệ thống</span>
              </div>
            </td>
            <td>
              <v-chip color="success" label size="small" rounded="lg">
                {{ formatDescription(log.description) }}
              </v-chip>
            </td>
            <td>{{ formatDate(log.created_at) }}</td>
            <td>
              <v-tooltip text="Xem chi tiết" location="top">
                <template v-slot:activator="{ props }">
                  <v-btn
                    v-bind="props"
                    icon
                    size="small"
                    color="primary"
                    variant="tonal"
                    @click="$emit('view-log', log)"
                  >
                    <v-icon size="20">mdi-eye-outline</v-icon>
                  </v-btn>
                </template>
              </v-tooltip>
            </td>
          </tr>
        </tbody>
      </v-table>
      <div v-else-if="loading" class="d-flex justify-center align-center py-5">
        <v-progress-circular
          indeterminate
          color="primary"
          size="64"
        ></v-progress-circular>
      </div>
      <div v-else class="text-center text-medium-emphasis py-3">
        Không tìm thấy hoạt động nào.
      </div>
    </v-card>
  </div>
</template>

<script setup>
import { defineProps } from "vue";
import { mdiEyeOutline } from "@mdi/js";

const props = defineProps({
  logs: { type: Array, required: true },
  meta: Object,
  formatDescription: Function,
  shortSubject: Function,
  formatDate: Function,
  openDetail: Function,
  loading: Boolean,
});
defineEmits(["view-log"]);
</script>

<style scoped>
.elevation-4 {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.user-info {
  display: flex;
  align-items: center;
  gap: 4px;
}
.user-name {
  font-weight: 500;
  color: #1976d2;
}
.user-id {
  font-weight: 400;
  color: #666;
}
.system-text {
  font-style: italic;
  color: #757575;
}
</style>
