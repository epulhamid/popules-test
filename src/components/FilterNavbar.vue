<template>
  <nav class="py-3 px-1 flex gap-1 overflow-auto">
    <button v-for="filter in filters" class="hover:bg-gray-100 hover:cursor-pointer text-gray-500 px-4 py-1 rounded-full transition">
      {{ filter }}
    </button>
  </nav>
</template>

<script setup>
  import { FILTERS } from '@/constants/filters.const';

  const filters = FILTERS
</script>