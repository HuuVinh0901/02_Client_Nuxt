<script setup>
import { formatVND } from "@/utils/formatCurrency";
import { ref, watch } from 'vue';

const props = defineProps({
  item: Object,
  selected: Boolean,
});

const emit = defineEmits(["update:quantity", "update:selected", "delete"]);

const internalSelected = ref(props.selected);

watch(() => props.selected, (newValue) => {
  internalSelected.value = newValue;
});
</script>

<template>
  <v-card
    class="cart-item-card elevation-2 rounded-lg"
    :class="{ 'selected-card': internalSelected }"
  >
    <div class="position-relative">
      <v-img
        v-if="item.image"
        :src="item.image"
        aspect-ratio="1"
        cover
        class="rounded-t-lg"
      />
      <v-sheet
        v-else
        height="100%"
        width="100%"
        class="rounded-t-lg bg-grey-lighten-3 d-flex align-center justify-center"
        style="aspect-ratio: 1;"
      >
        <v-icon size="40" color="grey-darken-1">mdi-image-off</v-icon>
      </v-sheet>
      <v-checkbox
        v-model="internalSelected"
        color="primary"
        hide-details
        class="position-absolute ma-2 top-0 left-0"
        @update:model-value="$emit('update:selected', $event)"
      />
    </div>

    <v-card-text class="pa-4">
      <h4 class="text-subtitle-1 font-weight-semibold text-primary mb-1">
        {{ item.product_name }}
      </h4>
      <p class="text-body-2 text-grey-darken-1 mb-2">
        {{ formatVND(item.price) }}
      </p>

      <div class="d-flex align-center justify-space-between mt-2">
        <div class="d-flex align-center">
          <v-btn
            icon
            size="x-small"
            variant="outlined"
            color="primary"
            class="rounded-circle me-2"
            @click="$emit('update:quantity', item.id, item.quantity - 1)"
            :disabled="item.quantity <= 1"
          >
            <v-icon size="small">mdi-minus</v-icon>
          </v-btn>
          <span class="text-body-2 font-weight-bold">{{ item.quantity }}</span>
          <v-btn
            icon
            size="x-small"
            variant="outlined"
            color="primary"
            class="rounded-circle ms-2"
            @click="$emit('update:quantity', item.id, item.quantity + 1)"
          >
            <v-icon size="small">mdi-plus</v-icon>
          </v-btn>
        </div>
        <v-btn
          icon
          size="small"
          color="error"
          variant="text"
          class="rounded-lg"
          @click="$emit('delete', item)"
        >
          <v-icon>mdi-trash-can-outline</v-icon>
        </v-btn>
      </div>

      <p class="text-subtitle-1 font-weight-bold text-primary mt-2 text-end">
        Tổng: {{ formatVND(item.price * item.quantity) }}
      </p>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.cart-item-card {
  transition: all 0.3s ease;
}

.cart-item-card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.selected-card {
  border: 2px solid #1976d2;
}

/* For Vuetify 3, use 'position-relative' and 'position-absolute' classes for positioning */
.position-relative {
  position: relative;
}

.position-absolute {
  position: absolute;
}

.top-0 {
  top: 0;
}

.left-0 {
  left: 0;
}
</style>