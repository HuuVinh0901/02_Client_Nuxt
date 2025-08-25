<template>
  <div>
    <v-card class="elevation-4">
      <v-table v-if="users.length > 0 && !loading" hover>
        <thead class="bg-blue-grey-lighten-5">
          <tr>
            <th class="text-left text-uppercase font-weight-bold">STT</th>
            <th class="text-left text-uppercase font-weight-bold">Tên</th>
            <th class="text-left text-uppercase font-weight-bold">Email</th>
            <th
              v-if="renderedFilter === 'topPurchases'"
              class="text-left text-uppercase font-weight-bold"
            >
              Số đơn mua
            </th>
            <th
              v-if="renderedFilter === 'topValue'"
              class="text-left text-uppercase font-weight-bold"
            >
              Giá trị đã mua
            </th>
            <th class="text-left text-uppercase font-weight-bold">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(user, index) in users" :key="user.id">
            <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td v-if="renderedFilter === 'topPurchases'">
              {{ user.total_quantity }}
            </td>
            <td v-if="renderedFilter === 'topValue'">
              {{ formatVND(user.total_spent) }}
            </td>
            <td>
              <div class="d-flex ga-2">
                <v-tooltip text="Xem chi tiết" location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn
                      v-if="canView"
                      v-bind="props"
                      icon
                      size="small"
                      color="primary"
                      variant="tonal"
                      @click="$emit('viewUser', user)"
                    >
                      <v-icon size="20">mdi-eye-outline</v-icon>
                    </v-btn>
                  </template>
                </v-tooltip>
                <v-tooltip
                  v-if="canEditAll || (canEditSelf && isCurrentUser(user.uuid))"
                  text="Cập nhật thông tin người dùng"
                  location="top"
                >
                  <template v-slot:activator="{ props }">
                    <v-btn
                      v-bind="props"
                      icon
                      size="small"
                      color="warning"
                      variant="tonal"
                      @click="$emit('editUser', user)"
                    >
                      <v-icon size="20">mdi-pencil-outline</v-icon>
                    </v-btn>
                  </template>
                </v-tooltip>
                <v-tooltip
                  v-if="
                    canDeleteAll || (canDeleteSelf && isCurrentUser(user.uuid))
                  "
                  text="Xóa người dùng"
                  location="top"
                >
                  <template v-slot:activator="{ props }">
                    <v-btn
                      v-bind="props"
                      icon
                      size="small"
                      color="error"
                      variant="tonal"
                      @click="$emit('openDeleteModal', user)"
                    >
                      <v-icon size="20">mdi-trash-can-outline</v-icon>
                    </v-btn>
                  </template>
                </v-tooltip>
              </div>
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
        Không tìm thấy người dùng nào.
      </div>
    </v-card>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";
import { formatVND } from "@/utils/formatCurrency";
import { mdiEyeOutline, mdiPencilOutline, mdiTrashCanOutline } from "@mdi/js";

defineProps({
  users: { type: Array, required: true },
  currentPage: Number,
  itemsPerPage: Number,
  renderedFilter: String,
  advancedFilter: String,
  canView: Boolean,
  canEditAll: Boolean,
  canDeleteAll: Boolean,
  canEditSelf: Boolean,
  canDeleteSelf: Boolean,
  isCurrentUser: Function,
  loading: Boolean,
});

defineEmits(["viewUser", "editUser", "openDeleteModal"]);
</script>

<style scoped>
.elevation-4 {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
