<template>
  <div class="min-h-screen bg-base-200 p-8">
    <div class="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 class="text-2xl font-bold">Bookmarks</h1>

      <div class="card bg-base-100 shadow-sm">
        <div class="card-body gap-4">
          <h2 class="card-title text-base">Add a bookmark</h2>
          <input
            v-model="form.url"
            class="input input-bordered w-full"
            type="url"
            placeholder="https://..."
          />
          <div class="card-actions justify-end">
            <button
              class="btn btn-primary"
              :disabled="loading"
              @click="addBookmark"
            >
              <span v-if="loading" class="loading loading-spinner loading-sm" />
              Add
            </button>
          </div>
        </div>
      </div>

      <div v-if="bookmarks.length" class="flex flex-col gap-3">
        <div
          v-for="b in bookmarks"
          :key="b.url + b.savedAt"
          class="card bg-base-100 shadow-sm"
        >
          <div class="card-body gap-1">
            <a
              :href="b.url"
              target="_blank"
              class="card-title text-base text-primary hover:underline"
            >
              {{ b.title }}
            </a>
            <p class="truncate text-sm text-muted">{{ b.url }}</p>
            <div class="mt-2 flex flex-wrap items-center gap-2">
              <span class="text-xs text-subtle">{{
                new Date(b.savedAt).toLocaleDateString()
              }}</span>
              <span
                v-for="tag in b.tags"
                :key="tag"
                class="badge badge-soft badge-primary text-xs"
                >{{ tag }}</span
              >
            </div>
          </div>
        </div>
      </div>

      <p v-else class="text-center text-sm text-subtle">No bookmarks yet.</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Bookmark } from "#shared/types";

const form = reactive({ url: "", title: "", tags: "" });
const bookmarks = ref<Bookmark[]>([]);
const loading = ref(false);

const addBookmark = async () => {
  if (!form.url) return;

  loading.value = true;
  try {
    const data = await $fetch<{ bookmark: Bookmark }>("/api/add-bookmark", {
      method: "POST",
      body: {
        url: form.url,
      },
    });

    bookmarks.value.unshift(data.bookmark);
    form.url = "";
    form.title = "";
    form.tags = "";
  } finally {
    loading.value = false;
  }
};
</script>
