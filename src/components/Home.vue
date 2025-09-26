<template>
  <h1>Count: {{ counterStore.count }}</h1>
  <button @click="increaseNumber()">Increase count</button>
</template>

<script setup>
  import { useCounterStore } from '@/stores/counter';

  const counterStore = useCounterStore()

  function increaseNumber() {
    counterStore.increment()
  }
</script>