<template>
  <div class="flex flex-col gap-4 h-full px-4 py-3">
    <section class="flex flex-col gap-2 items-start">
      <template v-for="sidebar in sidebars">
        <button @click="changeActiveTab(sidebar)" v-show="sidebar.hidden ? isVisible : true" :class="activeTab === sidebar.id ? 'bg-gray-100' : ''" class="h-[48px] w-full p-4 items-center rounded-full hover:bg-gray-100 hover:cursor-pointer transition-colors flex gap-3">
          <img :src="sidebar.icon" class="size-6" alt="more"><span>
            {{ sidebar.title }}
          </span>
        </button>
      </template>
      <button @click="isVisible = !isVisible" class="h-[48px] w-full p-4 flex items-center rounded-full hover:bg-gray-100 hover:cursor-pointer transition-colors">
        <div v-if="!isVisible" class="flex gap-3">
          <span>More</span><img src="/assets/icons/chevron-down.svg" class="size-6" alt="more">
        </div>
        <div v-else class="flex gap-3">
          <span>Less</span><img src="/assets/icons/chevron-up.svg" class="size-6" alt="more">
        </div>
      </button>
    </section>
    <div class="h-px w-full bg-gray-200"></div>
    <section class="grow-1">
      <p class="mb-4 text-gray-600">Join our community now!</p>
      <button class="h-[42px] w-full p-4 flex items-center justify-center font-bold rounded-full bg-zinc-800 text-white hover:text-gray-600 hover:bg-gray-100 hover:border-1 hover:cursor-pointer transition-colors">
        <span>Login</span>
      </button>
    </section>
    <section class="mb-4">
      <button @click="openMoreHandler()" class="h-[48px] w-full p-4 items-center rounded-full hover:bg-gray-100 hover:cursor-pointer transition-colors flex gap-3">
        <img src="/assets/icons/bars-menu.svg" class="size-6" alt="more"><span>More</span>
      </button>
    </section>
  </div>

  <Teleport to="body">
    <Transition name="popup">
      <div v-if="openMore" class="transition">
        <div ref="target" class="fixed bg-white bottom-24 left-2 shadow-md rounded-md z-2 px-4 py-3">
          <section>
            <button class="hover:cursor-pointer flex gap-2 p-2 rounded-md w-full mr-12">
              <span>About Us</span>
            </button>
            <div class="h-px bg-gray-100 my-1"></div>
            <button class="hover:cursor-pointer flex gap-2 p-2 rounded-md w-full mr-12">
              <span>Privacy Policy</span>
            </button>
            <div class="h-px bg-gray-100 my-1"></div>
            <button class="hover:cursor-pointer flex justify-center items-center gap-4 p-2 rounded-md w-full">
              <img :src="checked ? '/assets/icons/bulb-regular.svg' : '/assets/icons/bulb-solid.svg'" :class="checked ? '' : 'bg-gray-100'" class="rounded-full transition opacity-[0.7] h-[25px] w-[25px] p-1" alt="light-mode">
              <input id="toggle" v-model="checked" type="checkbox" hidden>
              <label
                for="toggle"
                class="relative flex cursor-pointer"
              >
                <span
                  class="w-8 h-4 bg-gray-200 rounded-full ring-2 ring-gray-200"
                ></span>
                <span
                  class="absolute top-0 w-4 h-4 bg-white rounded-full transition"
                  :class="{
                    'transform translate-x-4': checked
                  }"
                ></span>
              </label>
              <img :src="checked ? '/assets/icons/moon-solid.svg' : '/assets/icons/moon-regular.svg'" :class="checked ? 'bg-gray-100' : ''" class="rounded-full transition opacity-[0.7] h-[25px] w-[25px] p-1" alt="dark-mode">
            </button>
          </section>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { MENUS } from '@/constants/menus.const';
import { ref, useTemplateRef } from 'vue';
import { onClickOutside } from '@vueuse/core';

const isVisible = ref(false)
const activeTab = ref(0)
const openMore = ref(false)
const checked = ref(false)

const sidebars = MENUS

const target = useTemplateRef<HTMLElement>('target')
onClickOutside(target, event => {
  if (openMore) {
    openMore.value = false
  }
})

function changeActiveTab(sidebar) {
  activeTab.value = sidebar.id
}

function openMoreHandler() {
  openMore.value = true
}
</script>