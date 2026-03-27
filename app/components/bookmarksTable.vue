<script setup lang="ts">
import type { Bookmark } from "#shared/types";

defineProps<{
  bookmarks: Bookmark[];
}>();
</script>

<template>
  <div class="overflow-x-auto">
    <table class="table">
      <thead>
        <tr>
          <th>Title</th>
          <th>URL</th>
          <th>Saved</th>
          <th>Tags</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="b in bookmarks" :key="b.url + b.savedAt" class="hover">
          <td class="font-medium">{{ b.title }}</td>
          <td>
            <a :href="b.url" target="_blank" class="link link-primary truncate max-w-xs block">
              {{ b.url }}
            </a>
          </td>
          <td class="text-subtle text-sm whitespace-nowrap">
            {{ new Date(b.savedAt).toLocaleDateString() }}
          </td>
          <td>
            <div class="flex flex-wrap gap-1">
              <span
                v-for="tag in b.tags"
                :key="tag"
                class="badge badge-soft badge-primary text-xs"
              >{{ tag }}</span>
              <span v-if="!b.tags.length" class="text-subtle text-sm">—</span>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
