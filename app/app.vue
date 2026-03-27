<template>
  <div>Add a bookmark</div>
  <input v-model="form.url" class="input" type="text" placeholder="URL" />
  <button class="btn" @click="addBookmark">Add</button>

  <ul>
    <li v-for="b in bookmarks" :key="b.url + b.savedAt">
      <a :href="b.url" target="_blank">{{ b.title }}</a>
      — {{ b.url }} — {{ new Date(b.savedAt).toLocaleDateString() }}
      <span v-if="b.tags.length"> — {{ b.tags.join(", ") }}</span>
    </li>
  </ul>
</template>

<script lang="ts" setup>
import type { Bookmark } from "~/server/api/add-bookmark";

const form = reactive({ url: "", title: "", tags: "" });
const bookmarks = ref<Bookmark[]>([]);

const addBookmark = async () => {
  if (!form.url) return;

  const data = await $fetch<{ bookmarks: Bookmark[] }>("/api/add-bookmark", {
    method: "POST",
    body: {
      url: form.url,
      title: form.title || undefined,
      tags: form.tags
        ? form.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
    },
  });

  bookmarks.value = data.bookmarks;
  form.url = "";
  form.title = "";
  form.tags = "";
};
</script>
