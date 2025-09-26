<template>
  <div class="h-[100vh] overflow-hidden">
    <header class="fixed w-full">
      <Navbar />
    </header>
    <div class="h-[100vh] pt-21 grid grid-cols-12">
      <aside class="xl:col-span-2 col-span-3 lg:!flex !hidden">
        <Sidebar />
      </aside>
      <section class="xl:col-span-10 lg:col-span-9 col-span-12 overflow-auto no-scrollbar" @scroll="onScroll">
        <FilterNavbar class="no-scrollbar sticky top-0 bg-white z-1" />
        <section class="mt-6 px-3">
          <PostFeed />
        </section>
      </section>
    </div>
  </div>
</template>

<script setup>
  import FilterNavbar from './components/FilterNavbar.vue';
  import Navbar from './components/Navbar.vue';
  import PostFeed from './components/PostFeed.vue';
  import Sidebar from './components/Sidebar.vue';
  import { usePostStore } from './stores/post.store';

  const postStore = usePostStore()

  function onScroll (e) {
    const { scrollTop, clientHeight, scrollHeight } = e.target
    if (scrollTop + clientHeight >= scrollHeight) {
      if (!postStore.loadMorePost) {
        postStore.loadMore(true)
      }
    }
  }
</script>

<style>
  @import 'tailwindcss';

  @font-face {
    font-family: 'poppin';
    src: url('/assets/fonts/Poppins/Poppins-Regular.ttf');
  }

  body {
    font-family: 'poppin';
  }

    /* Chrome, Safari and Opera */
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }

  /* IE and Edge */
  .no-scrollbar {
    -ms-overflow-style: none;
  }

  /* Firefox */
  .no-scrollbar {
    scrollbar-width: none;
  }
</style>
