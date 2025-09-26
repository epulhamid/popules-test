<template>
  <div class="xl:columns-5 lg:columns-4 md:columns-3 columns-2 gap-8">
    <template v-for="post in postStore.postFeeds">
      <PostItem :post />
    </template>
  </div>
</template>

<script setup>
  import { onMounted, watch } from 'vue';
  import PostItem from './PostItem.vue';
import { usePostStore } from '@/stores/post.store';

  const postStore = usePostStore()

  onMounted(() => {
    fetchData()
  })

  watch(
    () => postStore.loadMorePost,
    async (newValue) => {
      if (newValue) {
        await fetchData()
      }
    }
  )

  const fetchData = async () => {
    try {
      const url = new URL('https://api.popules.com/api/feed')
      url.searchParams.append('offset', postStore.postFeedsParams.offset)
      url.searchParams.append('limit', postStore.postFeedsParams.limit)

      const res = await fetch(url)
      if (res.ok) {
        const result = await res.json()
        postStore.appendPostFeeds(result.data)
        postStore.postFeedsParams.offset = postStore.postFeedsParams.offset + postStore.postFeedsParams.limit
      }
    } catch (err) {
      console.log(err)
    } finally {
      postStore.loadMore(false)
    }
  }
</script>