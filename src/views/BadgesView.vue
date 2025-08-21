<script setup lang="ts">
import { onMounted, computed } from 'vue'
import BadgeList from '../components/BadgeList.vue'
import { useBadgesStore } from '@/stores/badges'
import { useSkillsStore } from '@/stores/skills'
import { useBadgeProgress } from '@/composables/useBadgeProgress'

const badges = useBadgesStore()
const skills = useSkillsStore()

onMounted(async () => {
  if (!skills.skills.length) await skills.fetchAll()
  await badges.refresh()
})

// Progress (todas las insignias, desbloqueadas o no)
const progressItems = computed(() => useBadgeProgress(skills.skills))
</script>

<template>
  <section class="rounded-2xl p-6 bg-white/90 dark:bg-gray-800/90 shadow-lg space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-lg font-semibold">Badges</h2>
      <button
        @click="badges.refresh"
        class="px-3 py-1.5 rounded-xl bg-gray-900 text-white hover:opacity-90 dark:bg-gray-700 text-sm"
      >
        Refresh
      </button>
    </div>

    <!-- Desbloqueadas (desde /badges) -->
    <div>
      <h3 class="font-semibold mb-2">Unlocked</h3>
      <BadgeList />
    </div>

    <!-- Progreso de TODAS (barra) -->
    <div class="mt-4">
      <h3 class="font-semibold mb-2">Progress towards all badges</h3>
      <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
        <li
          v-for="b in progressItems"
          :key="b.id"
          class="rounded-2xl p-4 bg-gray-100/70 dark:bg-gray-900/40"
        >
          <div class="flex items-center justify-between mb-1">
            <div class="flex items-center gap-2">
              <div
                class="size-7 rounded-lg"
                :class="
                  b.unlocked
                    ? 'bg-gradient-to-tr from-emerald-400 to-green-600'
                    : 'bg-gradient-to-tr from-slate-400 to-slate-600'
                "
                aria-hidden="true"
              ></div>
              <h4 class="font-medium">
                <span v-if="b.unlocked">✅</span>
                <span v-else>🔒</span>
                {{ b.name }}
              </h4>
            </div>
            <span class="text-xs opacity-70">{{ b.current }} / {{ b.target }}</span>
          </div>

          <p class="text-sm opacity-80 mb-2">{{ b.description }}</p>

          <!-- Progress bar -->
          <div class="h-2 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
            <div
              class="h-full rounded-full transition-[width]"
              :class="b.unlocked ? 'bg-emerald-500' : 'bg-sky-500'"
              :style="{ width: b.progress + '%' }"
            ></div>
          </div>
        </li>
      </ul>
    </div>

    <!-- Guía (cómo conseguirlas) -->
    <div class="mt-6 rounded-xl p-4 bg-gray-100/70 dark:bg-gray-900/40">
      <h3 class="font-semibold mb-2">How to unlock badges</h3>
      <ul class="list-disc list-inside text-sm space-y-1 opacity-80">
        <li><strong>Well-Rounded:</strong> Reach an average skill level of 3.5 or higher.</li>
        <li><strong>Mastermind:</strong> Reach an average of 4.5 or higher.</li>
        <li><strong>Expert Trio:</strong> Have 3 or more skills at level 5.</li>
        <li><strong>Perfectionist:</strong> Have 5 or more skills at level 5.</li>
        <li><strong>Climber:</strong> Have 5 or more skills at level ≥ 4.</li>
        <li><strong>High Achiever:</strong> Have 8 or more skills at level ≥ 4.</li>
        <li><strong>Persistent:</strong> Track 8 or more skills.</li>
        <li><strong>Generalist:</strong> Track 10 or more skills.</li>
        <li><strong>Marathon:</strong> Track 15 or more skills.</li>
        <li><strong>Steady Growth:</strong> Have 6 or more skills at level ≥ 3.</li>
      </ul>
    </div>
  </section>
</template>
