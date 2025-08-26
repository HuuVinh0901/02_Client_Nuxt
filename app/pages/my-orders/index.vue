<template>
  <v-container class="py-4">
    <v-row class="mb-1 mt-2" align="center">
      <v-col cols="12" md="6">
        <h2 class="text-h4 font-weight-bold text-blue-grey-darken-4">
          Lịch sử mua hàng
        </h2>
      </v-col>
    </v-row>

    <PurchaseSearch v-model:searchTerm="searchTerm" @update:searchTerm="doSearch" />
    <PurchaseTable
      :orders="orders"
      :currentPage="currentPage"
      :itemsPerPage="itemsPerPage"
      @view-order="viewOrder"
      :loading="loading"
    />
    

    <PurchasePagination 
      :totalPages="totalPages" 
      :currentPage="currentPage" 
      @go-to-page="goToPage"
    />

    <PurchaseDetailModal v-model="isModalVisible" :selectedOrder="selectedOrder" /> 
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
import { getPurchaseHistory } from "@/services/orderService";
import PurchaseSearch from "@/components/history/PurchaseSearch.vue";
import PurchaseTable from "@/components/history/PurchaseTable.vue";
import PurchasePagination from "@/components/history/PurchasePagination.vue";
import PurchaseDetailModal from "@/components/history/PurchaseDetailModal.vue";

const route = useRoute();
const router = useRouter();
const orders = ref([]);
const total = ref(0);
const currentPage = ref(1);
const itemsPerPage = ref(10);
const searchTerm = ref("");
const loading = ref(true);
const selectedOrder = ref(null);
const isModalVisible = ref(false); 

const fetchPurchaseHistory = async () => {
  loading.value = true;
  try {
    const res = await getPurchaseHistory({
      keyword: searchTerm.value,
      page: currentPage.value,
    });
    console.log("Lịch sử",res)
    orders.value = res.data;
    total.value = res.total;
    itemsPerPage.value = res.per_page;
  } catch (error) {
    console.error("Lỗi khi lấy lịch sử mua hàng:", error);
    orders.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
};

const viewOrder = (order) => {
  selectedOrder.value = order;
  isModalVisible.value = true; 
};

const doSearch = debounce(() => {
  currentPage.value = 1;
  router.replace({
    query: {
      page: 1,
      keyword: searchTerm.value || undefined,
    },
  });
}, 400);

const goToPage = (page) => {
  currentPage.value = page;
  router.replace({
    query: {
      page,
      keyword: searchTerm.value || undefined,
    },
  });
};

const totalPages = computed(() => Math.ceil(total.value / itemsPerPage.value));

onMounted(() => {
  currentPage.value = Number(route.query.page) || 1;
  searchTerm.value = route.query.keyword || "";
  fetchPurchaseHistory();
});

watch(
  () => [route.query.page, route.query.keyword],
  ([newPage, newKeyword]) => {
    currentPage.value = Number(newPage) || 1;
    searchTerm.value = newKeyword || "";
    fetchPurchaseHistory();
  }
);
</script>