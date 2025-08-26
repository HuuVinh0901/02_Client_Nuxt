<template>
  <v-container class="py-4">
    <v-row class="mb-1 mt-2" align="center">
      <v-col cols="12" md="6">
        <h2 class="text-h4 font-weight-bold text-blue-grey-darken-4">
          Danh sách sản phẩm
        </h2>
      </v-col>
      <v-col cols="12" md="6" class="d-flex justify-md-end">
        <v-btn
          class="text-none text-subtitle-1"
          color="#5865f2"
          variant="flat"
          v-if="canCreate"
          @click="openCreateModal"
        >
          Thêm sản phẩm
        </v-btn>
      </v-col>
    </v-row>

    <ProductSearch
      v-model:searchTerm="searchTerm"
      v-model:advancedFilter="advancedFilter"
      @search="doSearch"
      :products-length="products.length"
      :can-advanced-search="canAdvancedSearch"
    />

    <ProductTable
      :products="products"
      :loading="loading"
      :current-page="currentPage"
      :items-per-page="itemsPerPage"
      :total="total"
      :advanced-filter="advancedFilter"
      :can-edit="canEdit"
      :can-delete="canDelete"
      @view-product="viewProduct"
      @edit-product="openEditModal"
      @delete-product="openDeleteModal"
      :rendered-filter="renderedFilter"
    />

    <ProductPagination
      :totalPages="totalPages"
      :currentPage="currentPage"
      @prevPage="prevPage"
      @nextPage="nextPage"
      @goToPage="goToPage"
    />

    <ProductDetailModal
      v-model="showDetailModal"
      :product="selectedProduct"
      :image-url="imageUrl"
    />
    <AddProductModal
      v-model="showAddModal"
      :categories="categories"
      :form="addForm"
      :form-errors="addFormErrors"
      :image-preview="addImagePreview"
      :selected-category-id="selectedCategoryIdAdd"
      :loading="addProductLoading"
      @save="saveNewProduct"
      @image-change="handleAddImageChange"
      @category-change="onCategoryChangeAdd"
      @update:selectedCategoryId="selectedCategoryIdAdd = $event"
    />
    <EditProductModal
      :product="selectedProduct"
      :form="editForm"
      :form-errors="formErrors"
      :image-preview="imagePreview"
      v-model="showEditModal"
      :loading="editProductLoading"
      @save="saveChanges"
      @image-change="handleEditImageChange"
    />
    <SuccessModal
      v-model:visible="successModalVisible"
      :title="successTitle"
      :message="successMessage"
    />
    <ConfirmDeleteModal
      v-model:visible="confirmDeleteModalVisible"
      title="Xác nhận xóa"
      :message="`Bạn có chắc chắn muốn xóa sản phẩm ${
        deletingProduct?.product_name || ''
      }?`"
      confirmText="Xóa"
      cancelText="Hủy"
      @confirm="confirmDeleteProduct"
      @cancel="confirmDeleteModalVisible = false"
    />

    <ErrorModal
      v-model:visible="errorModalVisible"
      :title="errorTitle"
      :message="errorMessage"
    />
  </v-container>
</template>

<script setup>
definePageMeta({
  // middleware: "auth",
  requiresAuth: true,
});
import { ref, computed, onMounted, watch, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import { debounce } from "lodash-es";
import { useAuthStore } from "@/stores/auth";
import {
  getProducts,
  updateProduct,
  deleteProduct,
  getTopSellingProducts,
  getLeastSellingProducts,
  getProductDetails,
  createProduct,
} from "@/services/productService";
import {
  getAllCategory,
  getAttributesByCategory,
} from "@/services/categoryService";

import ProductTable from "@/components/product/ProductTable.vue";
import AddProductModal from "@/components/product/AddProductModal.vue";
import EditProductModal from "@/components/product/EditProductModal.vue";
import ProductDetailModal from "@/components/product/ProductDetailModal.vue";
import SuccessModal from "@/components/modal/SuccessModal.vue";
import ErrorModal from "@/components/modal/ErrorModal.vue";
import ConfirmDeleteModal from "@/components/modal/ConfirmDeleteModal.vue";
import ProductSearch from "@/components/search/ProductSearch.vue";
import ProductPagination from "@/components/product/ProductPagination.vue";

const defaultImage = "/images/default-product.png";
const config = useRuntimeConfig();

const imageUrl = computed(() => {
  return selectedProduct.value?.image
    ? `${config.public.imageStorage}${selectedProduct.value.image}`
    : ""; 
});

const renderedFilter = ref("");
const authStore = useAuthStore();
const canEdit = computed(() => authStore.hasPermission("product.update"));
const canDelete = computed(() => authStore.hasPermission("product.delete"));
const canCreate = computed(() => authStore.hasPermission("product.create"));
const canAdvancedSearch = computed(() =>
  authStore.hasPermission("statistic.view")
);

// State
const products = ref([]);
const total = ref(0);
const currentPage = ref(1);
const itemsPerPage = ref(10);
const searchTerm = ref("");
const showAdvancedFilter = ref(false);
const advancedFilter = ref("");

const addProductLoading = ref(false);
const editProductLoading = ref(false);
const loading = ref(true);

const categories = ref([]);
const selectedCategoryIdAdd = ref("null");
const addFormErrors = reactive({});
const addImagePreview = ref(defaultImage);

const showAddModal = ref(false);
const showEditModal = ref(false);
const showDetailModal = ref(false);
//Modal thành công
const successModalVisible = ref(false);
const successTitle = ref("");
const successMessage = ref("");
//Modal xác nhận xóa
const confirmDeleteModalVisible = ref(false);
const deletingProduct = ref(null);
const selectedProduct = ref(null);
// Modal báo lỗi
const errorModalVisible = ref(false);
const errorTitle = ref("");
const errorMessage = ref("");
const imagePreview = ref(defaultImage);
const editForm = reactive({
  quantity: 0,
  price: 0,
  description: "",
  attributes: {},
  image: "",
  newImageFile: null,
});
const addForm = reactive({
  product_name: "",
  category_id: "",
  quantity: 0,
  price: 0,
  description: "",
  attributes: {},
  image: null,
});
const formErrors = reactive({});

const route = useRoute();
const router = useRouter();

// Methods
const resetAddForm = () => {
  addForm.product_name = "";
  addForm.category_id = "";
  addForm.quantity = 0;
  addForm.price = 0;
  addForm.description = "";
  addForm.attributes = {};
  addForm.image = null;
  selectedCategoryIdAdd.value = null;
  addImagePreview.value = defaultImage;
  Object.keys(addFormErrors).forEach((k) => delete addFormErrors[k]);
};

const openCreateModal = async () => {
  await loadCategories();
  resetAddForm();
  showAddModal.value = true;
};

const loadCategories = async () => {
  try {
    const res = await getAllCategory();
    console.log(res)
    categories.value = res.result || [];
  } catch (err) {
    console.error("Lỗi khi lấy danh mục:", err);
  }
};

const onCategoryChangeAdd = async () => {
  // Reset attributes trước
  addForm.attributes = {};

  if (!selectedCategoryIdAdd.value) {
    addForm.category_id = "";
    return;
  }

  try {
    const res = await getAttributesByCategory(selectedCategoryIdAdd.value);
    const attrs = res.result || [];
    const newAttributes = {};

    attrs.forEach((attr) => {
      newAttributes[attr.id] = {
        name: attr.attribute_name,
        value: "",
      };
    });

    addForm.attributes = newAttributes;
    addForm.category_id = selectedCategoryIdAdd.value;
  } catch (err) {
    console.error("Lỗi khi lấy attributes:", err);
    addForm.attributes = {};
    addForm.category_id = "";
  }
};

const saveNewProduct = async () => {
  Object.keys(addFormErrors).forEach((k) => delete addFormErrors[k]);
  addProductLoading.value = true;
  try {
    const formData = new FormData();
    formData.append("product_name", addForm.product_name);
    formData.append("category_id", addForm.category_id);
    formData.append("quantity", addForm.quantity);
    formData.append("price", addForm.price);
    formData.append("description", addForm.description);
    if (addForm.image) {
      formData.append("image", addForm.image);
    }
    let index = 0;
    for (const attributeId in addForm.attributes) {
      if (
        Object.prototype.hasOwnProperty.call(addForm.attributes, attributeId)
      ) {
        formData.append(`attributes[${index}][id]`, attributeId);
        formData.append(
          `attributes[${index}][value]`,
          addForm.attributes[attributeId].value
        );
        index++;
      }
    }
    await createProduct(formData);
    showAddModal.value = false;
    await fetchProducts();

    successTitle.value = "Thêm sản phẩm thành công";
    successMessage.value = "Sản phẩm đã được thêm thành công!";
    successModalVisible.value = true;
  } catch (error) {
    if (error.response?.status === 422) {
      Object.assign(addFormErrors, error.response.data.errors);
    } else {
      errorTitle.value = "Lỗi thêm sản phẩm";
      errorMessage.value = "Có lỗi xảy ra khi thêm sản phẩm. Vui lòng thử lại.";
      errorModalVisible.value = true;
    }
  } finally {
    addProductLoading.value = false;
  }
};

const handleAddImageChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    addForm.image = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      addImagePreview.value = e.target.result;
    };
    reader.readAsDataURL(file);
  } else {
    addForm.image = null;
    addImagePreview.value = defaultImage;
  }
};

const handleEditImageChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    editForm.newImageFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreview.value = e.target.result;
    };
    reader.readAsDataURL(file);
  } else {
    editForm.newImageFile = null;
    imagePreview.value = selectedProduct.value?.image || defaultImage;
  }
};
const viewProduct = async (product) => {
  try {
    const res = await getProductDetails(product.uuid);
    selectedProduct.value = res;
    showDetailModal.value = true;
  } catch (error) {
    console.error(error);
    errorTitle.value = "Lỗi";
    errorMessage.value = "Không thể xem chi tiết sản phẩm. Vui lòng thử lại.";
    errorModalVisible.value = true;
  }
};
const openEditModal = async (product) => {
  try {
    const res = await getProductDetails(product.uuid);
    const data = res;
    console.log("Dữ liệu update",data)
    selectedProduct.value = data;
    editForm.quantity = Number(data.quantity) || 0;
    editForm.price = Number(data.price) || 0;
    editForm.updated_at=data.updated_at
    editForm.description = data.description || "";
    editForm.image = data.image || defaultImage;
    imagePreview.value = imageUrl.value;
    editForm.newImageFile = null;
    Object.keys(editForm.attributes).forEach((key) => {
      delete editForm.attributes[key];
    });
    if (data.attributes && Array.isArray(data.attributes)) {
      const newAttributes = {};
      data.attributes.forEach((attr) => {
        newAttributes[attr.id] = {
          name: attr.attribute_name,
          value: attr.value,
        };
      });
      Object.assign(editForm.attributes, newAttributes);
    }
    Object.keys(formErrors).forEach((key) => {
      delete formErrors[key];
    });
    showEditModal.value = true;
  } catch (error) {
    console.error("Lỗi khi lấy chi tiết sản phẩm:", error);
  }
};

const openDeleteModal = (product) => {
  deletingProduct.value = product;
  confirmDeleteModalVisible.value = true;
};

const confirmDeleteProduct = async () => {
  if (!deletingProduct.value) return;
  try {
    await deleteProduct(deletingProduct.value.uuid);
    confirmDeleteModalVisible.value = false;
    await fetchProducts();
    successTitle.value = "Xóa thành công";
    successMessage.value = "Sản phẩm đã được xóa thành công!";
    successModalVisible.value = true;
  } catch (error) {
    console.error("Lỗi khi xóa sản phẩm:", error);
    errorTitle.value = "Lỗi xóa sản phẩm";
    errorMessage.value = "Xóa sản phẩm thất bại. Vui lòng thử lại.";
    errorModalVisible.value = true;
  }
};

const saveChanges = async () => {
  Object.keys(formErrors).forEach((key) => {
    delete formErrors[key];
  });
  const formData = new FormData();
  formData.append("quantity", editForm.quantity);
  formData.append("price", editForm.price);
  formData.append("description", editForm.description);
  formData.append("updated_at", editForm.updated_at);
  formData.append("_method", "PUT");
  if (editForm.newImageFile) {
    formData.append("image", editForm.newImageFile);
  }
  let index = 0;
  for (const attributeId in editForm.attributes) {
    if (
      Object.prototype.hasOwnProperty.call(editForm.attributes, attributeId)
    ) {
      formData.append(`attributes[${index}][id]`, attributeId);
      formData.append(
        `attributes[${index}][value]`,
        editForm.attributes[attributeId].value
      );
      index++;
    }
  }
  editProductLoading.value = true;
  try {
    await updateProduct(selectedProduct.value.uuid, formData);
    showEditModal.value = false;
    await fetchProducts();
    successTitle.value = "Cập nhật thành công";
    successMessage.value = "Sản phẩm đã được cập nhật thành công!";
    successModalVisible.value = true;
  } catch (error) {
    if (error.response?.status === 422) {
      Object.assign(formErrors, error.response.data.errors);
    } else {
      errorTitle.value = "Lỗi cập nhật sản phẩm";
      errorMessage.value = "Có lỗi xảy ra khi cập nhật. Vui lòng thử lại.";
      errorModalVisible.value = true;
    }
  } finally {
    editProductLoading.value = false;
  }
};

const fetchProducts = async () => {
  loading.value = true;
  try {
    let res;
    renderedFilter.value = advancedFilter.value;
    if (advancedFilter.value === "topSelling") {
      res = await getTopSellingProducts({ keyword: searchTerm.value });
      
    } else if (advancedFilter.value === "leastSelling") {
      res = await getLeastSellingProducts({ keyword: searchTerm.value });
    } else {
      res = await getProducts({
        keyword: searchTerm.value,
        page: currentPage.value,
        limit: itemsPerPage.value,
      });
    }
    //Khi có bộ lọc nâng cao sẽ không phân trang nên trả về dữ liệu thành mảng
    if (advancedFilter.value) {
      products.value = res;
      total.value = products.value.length;
      itemsPerPage.value = total.value;
      console.log("Product",products.value)
    } else {
      products.value = res.data;
      total.value = res.total;
      itemsPerPage.value = res.per_page;
    }
  } catch (error) {
    console.error("Lỗi khi lấy danh sách sản phẩm:", error);
    products.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
};

const doSearch = debounce(() => {
  currentPage.value = 1;
  router.replace({
    query: {
      page: 1,
      keyword: searchTerm.value || undefined,
      filter: advancedFilter.value || undefined,
    },
  });
}, 400);

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    router.replace({
      query: {
        page,
        keyword: searchTerm.value || undefined,
        filter: advancedFilter.value || undefined,
      },
    });
  }
};

const prevPage = () => goToPage(currentPage.value - 1);
const nextPage = () => goToPage(currentPage.value + 1);

const totalPages = computed(() => Math.ceil(total.value / itemsPerPage.value));

onMounted(() => {
  currentPage.value = Number(route.query.page) || 1;
  searchTerm.value = route.query.keyword || "";
  advancedFilter.value = route.query.filter || "";
  showAdvancedFilter.value = !!advancedFilter.value;
  fetchProducts();
});

watch(
  () => [route.query.page, route.query.keyword, route.query.filter],
  ([newPage, newKeyword, newFilter]) => {
    currentPage.value = Number(newPage) || 1;
    searchTerm.value = newKeyword || "";
    advancedFilter.value = newFilter || "";
    fetchProducts();
  }
);
</script>
