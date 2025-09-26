<template>
  <div class="break-inside-avoid">
    <section class="rounded-sm relative">
      <img :src="props.post.thumbnail" loading="lazy" alt="post-image" class="sm:min-h-[200px] lg-h-[300px] max-h-[350px] w-full object-cover rounded-xl hover:cursor-pointer hover:brightness-90 transition">
      <img v-if="props.post?.uploads.length > 1" src="/assets/icons/album.png" loading="lazy" alt="multiple-image" class="size-3 absolute top-3 right-3 invert-100">
    </section>
    <section class="px-2">
      <p class="text-sm font-bold text-gray-700 mt-3">{{ props.post?.title ?? '-' }}</p>
      <div class="flex items-center mt-2 mb-6 gap-2">
        <img :src="props.post?.user.logo_url ?? defaultProfPic(props.post?.user.fullname ?? 'a')" alt="user-photo" class="size-4 rounded-full">
        <p class="text-sm font-bold text-gray-700 text-xs font-thin grow-1">{{ props.post?.user.fullname ?? '-' }}</p>
        <img src="/assets/icons/heart.png" alt="like-icon" class="size-4 float-end"><span v-if="props.post?.likes_count > 0" class="text-xs text-gray-600">{{ props.post?.likes_count }}</span>
      </div>
    </section>
  </div>
</template>

<script setup>
  const props = defineProps(['post'])

  function defaultProfPic(fullname) {
    const placeholderUrl = 'https://placehold.co/100x100/000000/ffffff?text='
    const firstLetter = fullname.substring(0, 1).toUpperCase()
    return `${placeholderUrl} ${firstLetter}`
  }
</script>