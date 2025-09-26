import { defineStore } from "pinia";
import { ref } from "vue";

export const usePostStore = defineStore('posts', () => {
  const postFeeds = ref([])
  const loadMorePost = ref(false)
  const postFeedsParams = ref({
    offset: 0,
    limit: 15
  })

  function appendPostFeeds(data) {
    postFeeds.value = [...postFeeds.value, ...data]
  }

  function loadMore(value) {
    loadMorePost.value = value
  }

  return { postFeeds, loadMorePost, postFeedsParams, appendPostFeeds, loadMore }
})