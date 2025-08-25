<script setup>
defineProps({
  currentPage: Number,
  totalPages: Number,
});

defineEmits(['prev', 'next', 'go-to']);
</script>

<template>
  <v-pagination
    :value="currentPage"
    :length="totalPages"
    @previous="$emit('prev')"
    @next="$emit('next')"
    @input="$emit('go-to', $event)"
    circle
  ></v-pagination>
</template>