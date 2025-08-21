<script setup lang="ts">
import { useBadgesStore } from '@/stores/badges'
const store = useBadgesStore()
</script>

<template>
  <div v-if="store.loading" class="text-sm opacity-70">Loading…</div>
  <div v-else-if="!store.badges.length" class="text-sm opacity-70">
    No badges yet. Keep leveling your skills!
  </div>

  <ul v-else class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <li
      v-for="b in store.badges"
      :key="b.id"
      class="rounded-2xl p-4 bg-white text-gray-900 shadow border border-black/5 dark:bg-gray-900 dark:text-white dark:border-white/10"
    >
      <div class="flex items-center gap-2 mb-1">
        <div class="size-7 rounded-lg bg-gradient-to-tr from-amber-400 to-yellow-600"></div>
        <h3 class="font-semibold">{{ b.name }}</h3>
      </div>
      <p class="text-sm opacity-80">{{ b.description }}</p>
    </li>
  </ul>
</template>
