<template>
  <v-container class="pa-4">
    <v-row class="mb-1 mt-2" align="center">
      <v-col cols="12" md="6">
        <h2 class="text-h4 font-weight-bold text-blue-grey-darken-4">
          Danh sách order
        </h2>
      </v-col>
    </v-row>

    <OrderSearch v-model:searchTerm="searchTerm" @update:searchTerm="doSearch" />
    <OrderTable
      :loading="loading"
      :orders="orders"
      :currentPage="currentPage"
      :itemsPerPage="itemsPerPage"
      @viewOrder="viewOrder"
    />
    <OrderPagination
      :totalPages="totalPages"
      :currentPage="currentPage"
      @prevPage="prevPage"
      @nextPage="nextPage"
      @goToPage="goToPage"
    />
    
    <OrderDetailModal
      :selectedOrder="selectedOrder"
      v-model="orderDetailModalVisible"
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
import { debounce } from "lodash-es";
import { getOrders } from "~/services/orderService";
import OrderSearch from "@/components/order/OrderSearch.vue";
import OrderTable from "@/components/order/OrderTable.vue";
import OrderPagination from "@/components/order/OrderPagination.vue";
import OrderDetailModal from "@/components/order/OrderDetailModal.vue";

const route = useRoute();
const router = useRouter();

const orders = ref([]);
const total = ref(0);
const currentPage = ref(1);
const itemsPerPage = ref(10);
const searchTerm = ref("");
const loading = ref(true);
const selectedOrder = ref(null);
const orderDetailModalVisible = ref(false); 

// Computed
const totalPages = computed(() => Math.ceil(total.value / itemsPerPage.value));

// Lấy dữ liệu đơn hàng
const fetchOrders = async () => {
  loading.value = true;
  try {
    const res = await getOrders({
      keyword: searchTerm.value,
      page: currentPage.value,
    });
    console.log(res)
    orders.value = res.data;
    total.value = res.total;
    itemsPerPage.value = res.per_page;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách đơn hàng:", error);
    orders.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
};

// Xem chi tiết đơn hàng
const viewOrder = (order) => {
  selectedOrder.value = order;
  orderDetailModalVisible.value = true;
};

// Debounce search
const doSearch = debounce(() => {
  currentPage.value = 1;
  router.replace({
    query: {
      page: 1,
      keyword: searchTerm.value || undefined,
    },
  });
}, 400);

// Phân trang
const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    router.replace({
      query: {
        page,
        keyword: searchTerm.value || undefined,
      },
    });
  }
};

const prevPage = () => goToPage(currentPage.value - 1);
const nextPage = () => goToPage(currentPage.value + 1);

// Lấy dữ liệu ban đầu
onMounted(() => {
  currentPage.value = Number(route.query.page) || 1;
  searchTerm.value = route.query.keyword || "";
  fetchOrders();
});

// Theo dõi thay đổi URL query để fetch
watch(
  () => [route.query.page, route.query.keyword],
  ([newPage, newKeyword]) => {
    currentPage.value = Number(newPage) || 1;
    searchTerm.value = newKeyword || "";
    fetchOrders();
  }
);
</script>

<style scoped>
.v-card {
  border: none;
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
