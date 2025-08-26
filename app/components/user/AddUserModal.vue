<template>
  <v-dialog v-model="isOpen" max-width="600" persistent>
    <v-card>
      <v-toolbar color="surface" flat density="compact">
        <v-toolbar-title class="text-h6 font-weight-bold text-grey-darken-3">
          Thêm người dùng mới
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-icon
          size="24"
          class="cursor-pointer text-gray-600 hover:text-red-500 transition mr-3"
          @click="closeModal"
        >
          mdi-close
        </v-icon>
      </v-toolbar>

      <v-divider></v-divider>

      <v-form @submit.prevent="handleSubmit" ref="formRef">
        <v-card-text class="pa-6 modal-body">
          <v-row>
            <v-col cols="12">
              <v-text-field
                label="Tên người dùng"
                placeholder="Ví dụ: Nguyễn Văn A"
                variant="outlined"
                density="compact"
                v-model="form.name"
                :rules="nameRules"
                :error-messages="formErrors.name || localErrors.name"
                required
              />
            </v-col>
            <v-col cols="12">
              <v-text-field
                label="Tên đăng nhập"
                placeholder="Ví dụ: nguyen.van.a"
                variant="outlined"
                density="compact"
                v-model="form.user_name"
                :rules="usernameRules"
                :error-messages="formErrors.user_name || localErrors.user_name"
                required
              />
            </v-col>
            <v-col cols="12">
              <v-text-field
                label="Email"
                placeholder="Ví dụ: a@gmail.com"
                type="email"
                variant="outlined"
                density="compact"
                v-model="form.email"
                :rules="emailRules"
                :error-messages="formErrors.email || localErrors.email"
                required
              />
            </v-col>
            <v-col cols="12">
              <v-text-field
                label="Mật khẩu"
                type="password"
                variant="outlined"
                density="compact"
                v-model="form.password"
                :rules="passwordRules"
                :error-messages="formErrors.password || localErrors.password"
                required
              />
            </v-col>
            <v-col cols="12">
              <v-select
                label="Quyền (Role)"
                placeholder="-- Chọn quyền --"
                variant="outlined"
                density="compact"
                :items="roles"
                item-title="name"
                item-value="id"
                v-model="form.role_id"
                :rules="roleRules"
                :error-messages="formErrors.role_id || localErrors.role_id"
                required
              />
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="d-flex justify-end pa-4">
          <v-btn
            class="text-none"
            color="grey-darken-1"
            variant="text"
            @click="closeModal"
            :disabled="props.loading"
          >
            Hủy
          </v-btn>
          <v-btn
            class="text-none text-subtitle-1"
            color="#5865f2"
            variant="flat"
            type="submit"
            :loading="props.loading"
            :disabled="!isFormValid || props.loading"
          >
            Thêm người dùng
          </v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { mdiClose } from "@mdi/js";

const props = defineProps({
  form: { type: Object, required: true },
  formErrors: { type: Object, required: true },
  modelValue: { type: Boolean, required: true },
  roles: { type: Array, required: true },
  loading: { type: Boolean, default: false },
});

const emit = defineEmits(["save", "update:modelValue"]);

const formRef = ref(null);
const localErrors = ref({});

// Validation rules
const nameRules = [
  (value) => {
    if (!value) return "Tên người dùng là bắt buộc";
    if (value.length < 2) return "Tên người dùng phải có ít nhất 2 ký tự";
    if (value.length > 50)
      return "Tên người dùng không được vượt quá 100 ký tự";
    if (!/^[a-zA-ZÀ-ỹ\s]+$/.test(value))
      return "Tên chỉ được chứa chữ cái và khoảng trắng";
    return true;
  },
];

const usernameRules = [
  (value) => {
    if (!value) return "Tên đăng nhập là bắt buộc";
    if (value.length < 3) return "Tên đăng nhập phải có ít nhất 3 ký tự";
    if (value.length > 20) return "Tên đăng nhập không được vượt quá 20s ký tự";
    if (!/^[a-zA-Z0-9._-]+$/.test(value))
      return "Tên đăng nhập chỉ được chứa chữ cái, số, dấu chấm, gạch dưới và gạch ngang";
    return true;
  },
];

const emailRules = [
  (value) => {
    if (!value) return "Email là bắt buộc";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) return "Email không đúng định dạng";
    if (value.length > 255) return "Email không được vượt quá 255 ký tự";
    return true;
  },
];

const passwordRules = [
  (value) => {
    if (!value) return "Mật khẩu là bắt buộc";
    if (value.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
    if (value.length > 255) return "Mật khẩu không được vượt quá 255 ký tự";
    return true;
  },
];

const roleRules = [
  (value) => {
    if (!value) return "Quyền là bắt buộc";
    return true;
  },
];

// Computed
const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const isFormValid = computed(() => {
  return (
    props.form.name &&
    props.form.user_name &&
    props.form.email &&
    props.form.password &&
    props.form.role_id &&
    nameRules.every((rule) => rule(props.form.name) === true) &&
    usernameRules.every((rule) => rule(props.form.user_name) === true) &&
    emailRules.every((rule) => rule(props.form.email) === true) &&
    passwordRules.every((rule) => rule(props.form.password) === true) &&
    roleRules.every((rule) => rule(props.form.role_id) === true)
  );
});

// Methods
const validateForm = () => {
  localErrors.value = {};
  let hasError = false;

  // Validate name
  const nameValidation = nameRules.find(
    (rule) => rule(props.form.name) !== true
  );
  if (nameValidation) {
    localErrors.value.name = nameValidation(props.form.name);
    hasError = true;
  }

  // Validate username
  const usernameValidation = usernameRules.find(
    (rule) => rule(props.form.user_name) !== true
  );
  if (usernameValidation) {
    localErrors.value.user_name = usernameValidation(props.form.user_name);
    hasError = true;
  }

  // Validate email
  const emailValidation = emailRules.find(
    (rule) => rule(props.form.email) !== true
  );
  if (emailValidation) {
    localErrors.value.email = emailValidation(props.form.email);
    hasError = true;
  }

  // Validate password
  const passwordValidation = passwordRules.find(
    (rule) => rule(props.form.password) !== true
  );
  if (passwordValidation) {
    localErrors.value.password = passwordValidation(props.form.password);
    hasError = true;
  }

  // Validate role
  const roleValidation = roleRules.find(
    (rule) => rule(props.form.role_id) !== true
  );
  if (roleValidation) {
    localErrors.value.role_id = roleValidation(props.form.role_id);
    hasError = true;
  }

  return !hasError;
};

const handleSubmit = async () => {
  if (validateForm()) {
    emit("save");
  }
};

const closeModal = () => {
  localErrors.value = {};
  isOpen.value = false;
};

// Watch for form changes to clear local errors
watch(
  () => props.form,
  () => {
    localErrors.value = {};
  },
  { deep: true }
);

// Clear local errors when modal opens
watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal) {
      localErrors.value = {};
    }
  }
);
</script>

<style scoped>
.modal-body {
  max-height: 70vh;
  overflow-y: auto;
}
</style>
