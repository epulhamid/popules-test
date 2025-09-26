<template>
  <div v-if="!props.mobileView">
    <p class="mb-[28px] text-sm font-semibold">Quick Access</p>
    <section class="grid grid-cols-3 gap-5">
      <template v-for="menu in menus">
        <button class="hover:bg-gray-100 hover:cursor-pointer text-sm grid gap-2 place-items-center p-2 rounded-md">
          <img :src="menu.icon" class="size-6" alt="explore">
          <span>{{ menu.title }}</span>
        </button>
      </template>
    </section>
  </div>
  <div v-else>
    <section>
      <template v-for="menu in menus">
        <button class="hover:cursor-pointer flex gap-2 p-2 rounded-md w-full mr-12">
          <img :src="menu.icon" class="size-6" alt="explore">
          <span>{{ menu.title }}</span>
        </button>
        <div class="h-px bg-gray-100 my-1"></div>
      </template>
      <button class="hover:cursor-pointer flex gap-2 p-2 rounded-md w-full mr-12">
        <img src="/assets/icons/settings.png" class="size-6" alt="explore">
        <span>Settings</span>
      </button>
    </section>
  </div>
</template>

<script setup>
  import { MENUS } from '@/constants/menus.const';

  const props = defineProps(['mobileView'])

  const menus = MENUS
</script>