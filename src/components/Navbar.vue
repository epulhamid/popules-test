<template>
  <nav class="grid grid-cols-12 gap-1 h-[79px] px-6 border-1 border-transparent border-b-gray-200">
    <section class="xl:col-span-2 lg:col-span-3 col-span-6 self-center">
      <img class="w-[10rem] ml-3" src="https://www.popules.com/img/popules_logo.png" alt="logo">
    </section>
    <section class="xl:col-span-4 col-span-4 lg:!flex !hidden self-center mr-6 -ml-3">
      <div class="w-full flex justify-between bg-gray-100 h-[40px] px-4 py-2 rounded-full">
        <input class="ml-3 focus:outline-none w-full" type="text" placeholder="Search...">
        <img src="/assets/icons/search.png" class="opacity-[0.5]" alt="search">
      </div>
    </section>
    <section class="xl:col-span-6 lg:col-span-5 col-span-6 lg:!flex !hidden flex self-center justify-self-end gap-2 h-[40px]">
      <button class="rounded-full bg-pink-600 text-white font-bold py-1 px-5 hover:cursor-pointer hover:opacity-[0.8]">
        Post
      </button>
      <button @click="openMenuHandler(false)" class="rounded-full bg-gray-200 p-2 hover:cursor-pointer hover:bg-gray-300">
        <img src="/assets/icons/menu.png" class="h-full" alt="menu">
      </button>
      <button class="rounded-full bg-gray-200 p-3 hover:cursor-pointer hover:bg-gray-300">
        <img src="/assets/icons/notification.png" class="h-full" alt="notification">
      </button>
      <button class="rounded-full bg-gray-200 p-2 hover:cursor-pointer hover:bg-gray-300">
        <img src="/assets/icons/profile.png" class="h-full" alt="profile">
      </button>
    </section>
    <section class="lg:!hidden flex self-center justify-self-end col-span-6 h-[40px] gap-4">
      <button class="p-2 hover:cursor-pointer">
        <img src="/assets/icons/search.png" class="h-full opacity-[0.4]" alt="search">
      </button>
      <button @click="openMenuHandler(true)" class="p-2 hover:cursor-pointer">
        <img src="/assets/icons/menu.png" class="h-full opacity-[0.4]" alt="menu">
      </button>
    </section>
  </nav>
  
  <Teleport to="body">
    <Transition name="popup">
      <div v-if="openMenu" class="transition">
        <div ref="target" class="fixed bg-white top-18 right-2 shadow-md rounded-md z-2" :class="!isMobileView ? 'p-[20px]' : 'px-3 py-2'">
          <QuickMenu :mobileView="isMobileView" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
  import { ref, useTemplateRef } from 'vue';
  import { onClickOutside } from '@vueuse/core';
  import QuickMenu from './QuickMenu.vue';

  const openMenu = ref(false)
  const isMobileView = ref(false)

  const target = useTemplateRef<HTMLElement>('target')
  onClickOutside(target, event => {
    if (openMenu) {
      openMenu.value = false
    }
  })

  function openMenuHandler(mobile = false) {
    openMenu.value = true
    isMobileView.value = mobile
  }
</script>

<style>
  .popup-enter-from {
    opacity: 0;
  }

  .popup-leave-to {
    opacity: 0;
  }
</style>