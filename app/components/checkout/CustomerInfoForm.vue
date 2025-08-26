<template>
  <v-card class="checkout-card elevation-6 rounded-xl">
    <v-card-title class="panel pa-4 text-white text-h6 font-weight-bold">
      Thông tin khách hàng
    </v-card-title>
    <v-card-text class="pa-6">
      <v-form ref="form" validate-on="blur">
        <v-text-field
          v-model="internalCustomerInfo.name"
          label="Họ và tên"
          variant="underlined"
          :rules="[rules.required]"
          :disabled="true"
          class="mb-4"
        />

        <v-text-field
          v-model="internalCustomerInfo.phone"
          label="Số điện thoại"
          variant="underlined"
          :rules="[rules.required, rules.phone]"
          counter="10"
          :hide-details="false"
          class="mb-4"
        />
        
        <v-textarea
          v-model="internalCustomerInfo.address"
          label="Địa chỉ giao hàng"
          variant="underlined"
          :rules="[rules.required]"
          rows="3"
          class="mb-4"
        />

        <v-textarea
          v-model="internalCustomerInfo.note"
          label="Ghi chú (tùy chọn)"
          variant="underlined"
          rows="2"
        />
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { ref, watch, defineExpose } from 'vue';

const props = defineProps({
  customerInfo: Object,
});

const emit = defineEmits(['update:customerInfo', 'form-valid']);

const form = ref(null);
const internalCustomerInfo = ref({ ...props.customerInfo });

watch(internalCustomerInfo, (newVal) => {
  emit('update:customerInfo', newVal);
}, { deep: true });

const rules = {
  required: value => !!value || 'Không được để trống.',
  phone: value => {
    const pattern = /^[0-9]{10}$/;
    return pattern.test(value) || 'Số điện thoại phải có đúng 10 chữ số.';
  },
};

// Phương thức mới để expose hàm xác thực ra ngoài
const validateForm = async () => {
  return await form.value.validate();
};

// Expose phương thức ra ngoài để component cha có thể gọi
defineExpose({
  validateForm
});
</script>
<style scoped>
.panel{
  background: linear-gradient(90deg, #4a90e2, #7b2cbf) !important;
}
</style>