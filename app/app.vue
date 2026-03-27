<template>
  <div>
    Add a bookmark
  </div>
  <input v-model="url" class="input" type="text"/>
  <button class="btn" @click="addBookmark">Add</button>
  <ul>
    <li v-for="bookmark in bookmarks" :key="bookmark">{{ bookmark }}</li>
  </ul>
</template>

<script lang="ts" setup>
const url = ref('')
const bookmarks = ref<string[]>([])

const addBookmark = async () => {
  if (!url.value) return
  await useFetch<{ bookmarks: string[] }>('/api/add-bookmark', {
    method: 'POST',
    body: {url: url.value},
  })

  bookmarks.value.push(url.value)
  url.value = ''
}
</script>