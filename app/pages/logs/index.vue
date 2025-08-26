<template>
  <v-container class="py-4">
    <v-row class="mb-1 mt-2" align="center">
      <v-col cols="12" md="6">
        <h2 class="text-h4 font-weight-bold text-blue-grey-darken-4">
          Hoạt động
        </h2>
      </v-col>
    </v-row>

    <LogTable
      :logs="logs"
      :meta="meta"
      :loading="loading"
      :format-description="formatDescription"
      :short-subject="shortSubject"
      :format-date="formatDate"
      @view-log="openDetail"
    />

    <LogPagination
      v-if="totalPages > 1"
      :totalPages="totalPages"
      :currentPage="currentPage"
      @goToPage="goToPage"
      @prevPage="prevPage"
      @nextPage="nextPage"
    />

    <LogDetailModal
      :selectedLog="selectedLog"
      :format-description="formatDescription"
      :short-subject="shortSubject"
      v-model="isDetailModalVisible"
      @view-log="openDetail"
    />
  </v-container>
</template>

<script setup>
definePageMeta({
  // middleware: "auth",
  requiresAuth: true,
});
import { ref, computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import LogTable from "@/components/logs/LogTable.vue";
import LogPagination from "@/components/logs/LogPagination.vue";
import LogDetailModal from "@/components/logs/LogDetailModal.vue";
import { getActivityLog } from "~/services/logService";

const route = useRoute();
const router = useRouter();

const logs = ref([]);
const meta = ref({ current_page: 1, per_page: 10, last_page: 1 });
const currentPage = ref(1);
const loading = ref(true);
const selectedLog = ref(null);
const isDetailModalVisible = ref(false);

// --- Fetch logs ---
const fetchLogs = async () => {
  loading.value = true;
  try {
    const res = await getActivityLog(currentPage.value);
    console.log(res)
    logs.value = res.data;
    meta.value = res.meta;
  } catch (err) {
    console.error("Lỗi khi fetch logs:", err);
    logs.value = [];
    meta.value = { current_page: 1, per_page: 10, last_page: 1 };
  } finally {
    loading.value = false;
  }
};

const totalPages = computed(() => meta.value.last_page || 1);

// --- Pagination ---
const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    router.replace({
      query: {
        page,
      },
    });
  }
};
const prevPage = () => goToPage(currentPage.value - 1);
const nextPage = () => goToPage(currentPage.value + 1);

// --- Format helpers ---
const formatDescription = (desc) => {
  switch (desc) {
    case "update_user":
      return "Cập nhật tài khoản";
    case "create_user":
      return "Đăng kí tài khoản";
    case "delete_user":
      return "Xóa tài khoản";
    case "delete_product":
      return "Xóa Sản phẩm";
    case "update_product":
      return "Cập nhật Sản phẩm";
    case "create_product":
      return "Thêm mới Sản phẩm";
    case "User logged in":
      return "Đăng nhập";
    case "User logged out":
      return "Đăng xuất";
    default:
      return desc;
  }
};
const shortSubject = (subject) => (subject ? subject.split("\\").pop() : "");
const formatDate = (date) => new Date(date).toLocaleString("vi-VN");

// --- Detail modal ---
const openDetail = (log) => {
  console.log(log);
  selectedLog.value = log;
  isDetailModalVisible.value = true;
};

watch(isDetailModalVisible, (newVal) => {
  if (!newVal) {
    selectedLog.value = null;
  }
});

// --- Init ---
onMounted(() => {
  currentPage.value = Number(route.query.page) || 1;
  fetchLogs();
});

// --- Sync khi URL thay đổi ---
watch(
  () => route.query.page,
  (newPage) => {
    currentPage.value = Number(newPage) || 1;
    fetchLogs();
  }
);
</script>
