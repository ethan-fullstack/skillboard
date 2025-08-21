<script setup lang="ts">
import { useSkillsStore, type Skill } from '@/stores/skills'
const store = useSkillsStore()

function inc(s: Skill) {
  if (s.level < 5) store.update(s.id, { level: s.level + 1 })
}
function dec(s: Skill) {
  if (s.level > 0) store.update(s.id, { level: s.level - 1 })
}
function remove(s: Skill) {
  store.remove(s.id)
}
</script>

<template>
  <div v-if="store.loading" class="text-sm opacity-70">Loading…</div>
  <div v-else-if="!store.skills.length" class="text-sm opacity-70">
    No skills yet. Add your first one!
  </div>

  <ul v-else class="grid gap-2">
    <li
      v-for="s in store.skills"
      :key="s.id"
      class="rounded-xl p-3 bg-gray-100/70 dark:bg-gray-900/40 flex items-center justify-between"
    >
      <div>
        <p class="font-medium">{{ s.name }}</p>
        <p class="text-xs opacity-70">Level: {{ s.level }}</p>
      </div>
      <div class="flex items-center gap-1">
        <button @click="dec(s)" class="px-2 py-1 rounded-lg bg-white/70 dark:bg-gray-800/70">
          –
        </button>
        <button @click="inc(s)" class="px-2 py-1 rounded-lg bg-white/70 dark:bg-gray-800/70">
          +
        </button>
        <button @click="remove(s)" class="ml-2 px-3 py-1.5 rounded-lg bg-rose-600 text-white">
          Delete
        </button>
      </div>
    </li>
  </ul>
</template>
