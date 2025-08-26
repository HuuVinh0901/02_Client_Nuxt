<script setup>
import { formatVND } from "@/utils/formatCurrency";

defineProps({
  total: {
    type: Number,
    default: 0,
  },
});
</script>

<template>
  <v-card
    flat
    color="grey lighten-4"
    class="pa-4 rounded-lg elevation-2"
    style="background: linear-gradient(90deg, #f5f7fa 0%, #ffffff 100%);"
  >
    <v-row align="center" justify="space-between">
      <v-col cols="auto">
        <h3 class="text-h6 font-weight-bold text-grey-darken-1">Tổng đã chọn: {{ total > 0 ? formatVND(total) : "0 đ" }} </h3>
      </v-col>
    </v-row>
  </v-card>
</template>

<style scoped>
.v-card {
  transition: box-shadow 0.3s ease;
}

.v-card:hover {
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
}
</style>