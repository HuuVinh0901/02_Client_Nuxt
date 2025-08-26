<template>
  <v-container class="pa-4">
    <v-row class="mb-1 mt-2" align="center">
      <v-col cols="12" md="6">
        <h2 class="text-h4 font-weight-bold text-blue-grey-darken-4">
          Danh sách người dùng
        </h2>
      </v-col>
      <v-col cols="12" md="6" class="d-flex justify-md-end">
        <v-btn
          class="text-none text-subtitle-1"
          color="#5865f2"
          variant="flat"
          @click="openAddUserModal"
        >
          Đăng kí tài khoản
        </v-btn>
      </v-col>
    </v-row>

    <UserSearch
      v-model:searchTerm="searchTerm"
      v-model:advancedFilter="advancedFilter"
      @search="doSearch"
      :usersLength="users.length"
      :can-advanced-search="canAdvancedSearch"
    />
    <UserTable
      :users="users"
      :loading="loading"
      :currentPage="currentPage"
      :itemsPerPage="itemsPerPage"
      :renderedFilter="renderedFilter"
      :canView="canView"
      :canEditAll="canEditAll"
      :canDeleteAll="canDeleteAll"
      :canEditSelf="canEditSelf"
      :canDeleteSelf="canDeleteSelf"
      :isCurrentUser="isCurrentUser"
      @viewUser="viewUser"
      @editUser="openEditDialog"
      @openDeleteModal="openDeleteModal"
    />
    <UserPagination
      :totalPages="totalPages"
      :currentPage="currentPage"
      @prevPage="prevPage"
      @nextPage="nextPage"
      @goToPage="goToPage"
    />
    <UserDetailModal
      :selectedUser="selectedUser"
      v-model="userDetailModalVisible"
    />
    <AddUserModal
      v-model="addUserModalVisible"
      :form="addUserForm"
      :form-errors="formErrors"
      :roles="roles"
      :loading="addUserloading"
      @save="submitAddUser"
    />
    <UserEditModal
      :editUserData="editUserData"
      :formErrors="formErrors"
      :roles="roles"
      :canEditAll="canEditAll"
      v-model="userEditModalVisible"
      @submitEditUser="submitEditUser"
    />

    <ConfirmDeleteModal
      v-model:visible="confirmDeleteModalVisible"
      :title="'Xác nhận xóa'"
      :message="
        isDeletingSelf
          ? 'Bạn có chắc muốn xóa chính tài khoản của mình? Phiên đăng nhập sẽ kết thúc ngay khi xóa'
          : 'Bạn có chắc chắn muốn xóa người dùng này?'
      "
      confirmText="Xóa"
      cancelText="Hủy"
      @confirm="confirmDeleteUser"
      @cancel="confirmDeleteModalVisible = false"
    />
    <SuccessModal
      v-model:visible="successModalVisible"
      :title="successTitle"
      :message="successMessage"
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
import { ref, computed, onMounted, watch } from "vue";
import { useAuthStore } from "@/stores/auth";
import {
  getUsers,
  getUserDetail,
  updateUser,
  deleteUser,
  getTopBuyersByQuantity,
  getTopBuyersBySpent,
  createUser,
} from "~/services/userService";
import { useRoute, useRouter } from "vue-router";
import { debounce } from "lodash-es";
import { getAllRole } from "~/services/roleService";
// Import các components đã được chuyển đổi sang Vuetify
import SuccessModal from "@/components/modal/SuccessModal.vue";
import ConfirmDeleteModal from "@/components/modal/ConfirmDeleteModal.vue";
import UserSearch from "@/components/search/UserSearch.vue";
import UserTable from "@/components/user/UserTable.vue";
import UserPagination from "@/components/user/UserPagination.vue";
import UserDetailModal from "@/components/user/UserDetailModal.vue";
import UserEditModal from "@/components/user/UserEditModal.vue";
import ErrorModal from "@/components/modal/ErrorModal.vue";
import AddUserModal from "@/components/user/AddUserModal.vue";
const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const renderedFilter = ref("");

// Dữ liệu
const users = ref([]);
const total = ref(0);
const currentPage = ref(1);
const itemsPerPage = ref(10);
const searchTerm = ref("");
const advancedFilter = ref("");

const addUserloading = ref(false);
const loading = ref(true);
const selectedUser = ref(null);
const roles = ref([]);
//Dữ liệu form thêm người dùng
const addUserModalVisible = ref(false);
const addUserForm = ref({
  name: "",
  user_name: "",
  email: "",
  password: "",
  role_id: null,
});
//Dữ liệu form edit
const editUserData = ref({ user_name: "", name: "", email: "", role: "" });
const formErrors = ref({});

// Trạng thái Dialogs
const userDetailModalVisible = ref(false);
const userEditModalVisible = ref(false);

const successModalVisible = ref(false);
const successTitle = ref("");
const successMessage = ref("");

const confirmDeleteModalVisible = ref(false);
const deletingUser = ref(null);
//Modal báo lỗi
const errorModalVisible = ref(false);
const errorTitle = ref("");
const errorMessage = ref("");
// Quyền
const canView = computed(
  () =>
    authStore.hasPermission("user.view") ||
    authStore.hasPermission("user.view.self")
);
const canEditAll = computed(() => authStore.hasPermission("user.update"));
const canDeleteAll = computed(() => authStore.hasPermission("user.delete"));
const canEditSelf = computed(() => authStore.hasPermission("user.update.self"));
const canDeleteSelf = computed(() =>
  authStore.hasPermission("user.delete.self")
);
const canAdvancedSearch = computed(() =>
  authStore.hasPermission("statistic.view")
);
const isDeletingSelf = computed(
  () => deletingUser.value?.uuid === authStore.user?.uuid
);
const fetchRoles = async () => {
  try {
    const res = await getAllRole();
    console.log("Role", res);
    roles.value = res;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách roles:", error);
  }
};
// Hàm xử lý
const fetchUsers = async () => {
  loading.value = true;
  try {
    let res;
    renderedFilter.value = advancedFilter.value;
    if (advancedFilter.value === "topPurchases") {
      res = await getTopBuyersByQuantity({ keyword: searchTerm.value });
    } else if (advancedFilter.value === "topValue") {
      res = await getTopBuyersBySpent({ keyword: searchTerm.value });
    } else {
      res = await getUsers({
        page: currentPage.value,
        limit: itemsPerPage.value,
        keyword: searchTerm.value,
      });
    }
    //Khi có bộ lọc nâng cao sẽ không phân trang nên trả về dữ liệu thành mảng
    if (advancedFilter.value) {
      users.value = res;
      total.value = users.value.length;
      itemsPerPage.value = total.value;
    } else {
      users.value = res.data;
      total.value = res.total;
      itemsPerPage.value = res.per_page;
    }
  } catch (err) {
    console.error(err);
    users.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
};

const viewUser = async (user) => {
  try {
    const res = await getUserDetail(user.uuid);
    selectedUser.value = res;
    userDetailModalVisible.value = true;
  } catch (error) {
    console.error(error);
  }
};
const openAddUserModal = async () => {
  try {
    await fetchRoles();

    // Reset form và lỗi
    addUserForm.value = {
      name: "",
      user_name: "",
      email: "",
      password: "",
      role_id: null,
    };
    formErrors.value = {};

    addUserModalVisible.value = true;
  } catch (error) {
    console.error("Lỗi khi mở modal:", error);
  }
};
const submitAddUser = async () => {
  // Bắt đầu loading
  addUserloading.value = true;

  // Clear backend errors (chỉ giữ lại lỗi từ server như trùng email, username)
  formErrors.value = {};

  try {
    await createUser(addUserForm.value);

    // Đóng modal và refresh data
    addUserModalVisible.value = false;
    await fetchUsers();

    // Hiển thị thông báo thành công
    successTitle.value = "Thêm người dùng thành công";
    successMessage.value = "Người dùng mới đã được thêm vào hệ thống!";
    successModalVisible.value = true;
  } catch (error) {
    if (error.response && error.response.status === 422) {
      // Chỉ hiển thị lỗi từ server (trùng email, username, etc.)
      const serverErrors = error.response.data.errors;

      formErrors.value = serverErrors;
    } else {
      // Lỗi khác từ server
      errorTitle.value = "Lỗi thêm người dùng";
      errorMessage.value =
        "Có lỗi xảy ra khi thêm người dùng. Vui lòng thử lại.";
      errorModalVisible.value = true;
    }
    console.error("Lỗi khi thêm người dùng:", error);
  } finally {
    addUserloading.value = false;
  }
};
const openEditDialog = async (user) => {
  await fetchRoles();
  editUserData.value = {
    uuid: user.uuid,
    name: user.name,
    user_name: user.user_name,
    email: user.email,
    role_id: user.role,
  };
  userEditModalVisible.value = true;
};

const submitEditUser = async () => {
  loading.value = true;
  formErrors.value = {};
  try {
    await updateUser(editUserData.value.uuid, {
      name: editUserData.value.name,
      email: editUserData.value.email,
      user_name: editUserData.value.user_name,
      role_id: editUserData.value.role_id,
    });
    userEditModalVisible.value = false;
    await fetchUsers();
    successTitle.value = "Cập nhật thành công";
    successMessage.value = "Thông tin user đã được cập nhật!";
    successModalVisible.value = true;
  } catch (error) {
    if (error.response && error.response.status === 422) {
      formErrors.value = error.response.data.errors;
    } else {
      console.error("Lỗi cập nhật user:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại.");
    }
  } finally {
    loading.value = false;
  }
};

const openDeleteModal = (user) => {
  deletingUser.value = user;
  confirmDeleteModalVisible.value = true;
};

const confirmDeleteUser = async () => {
  if (!deletingUser.value) return;
  try {
    await deleteUser(deletingUser.value.uuid);
    confirmDeleteModalVisible.value = false;
    if (isDeletingSelf.value) {
      console.log("Xóa chỉnh mình", isDeletingSelf.value);
      await authStore.logout();
      window.location.href = "/login";
    } else {
      await fetchUsers();
      successTitle.value = "Xóa thành công";
      successMessage.value = "User đã được xóa thành công!";
      successModalVisible.value = true;
    }
  } catch (error) {
    console.error("Lỗi khi xóa user:", error);
    fetchUsers();
    errorTitle.value = "Lỗi xóa người dùng";
    errorMessage.value = "Xóa người dùng thất bại. Vui lòng thử lại.";
    errorModalVisible.value = true;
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
const isCurrentUser = (uuid) => authStore.user?.uuid === uuid;

onMounted(() => {
  currentPage.value = Number(route.query.page) || 1;
  searchTerm.value = route.query.keyword || "";
  advancedFilter.value = route.query.filter || "";
  fetchUsers();
  // fetchRoles();
});

watch(
  () => [route.query.page, route.query.keyword, route.query.filter],
  ([newPage, newKeyword, newFilter]) => {
    currentPage.value = Number(newPage) || 1;
    searchTerm.value = newKeyword || "";
    advancedFilter.value = newFilter || "";
    fetchUsers();
  }
);
</script>

<style scoped>
.v-card {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
