<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="grid gap-6 md:grid-cols-2">
    <!-- Card Azul (antes Modern UI) -->
    <div class="rounded-2xl p-6 bg-gradient-to-tr from-sky-500 to-indigo-500 text-white shadow-lg">
      <h2 class="text-lg font-semibold mb-2">Reach Your Badges</h2>
      <p class="text-sm opacity-90">
        Your progress unlocks achievements. Keep improving your skills to collect all the badges.
      </p>

      <ul class="mt-4 text-sm space-y-1">
        <li>🏅 <strong>Well-Rounded:</strong> Average ≥ 3.5</li>
        <li>🌟 <strong>Mastermind:</strong> Average ≥ 4.5</li>
        <li>🔥 <strong>Expert Trio:</strong> 3+ skills at level 5</li>
        <li>💎 <strong>Perfectionist:</strong> 5+ skills at level 5</li>
        <li>📈 <strong>Climber:</strong> 5+ skills at level ≥ 4</li>
        <li>🏆 <strong>High Achiever:</strong> 8+ skills at level ≥ 4</li>
      </ul>

      <RouterLink
        to="/badges"
        class="mt-4 inline-block px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-sm font-medium"
      >
        View All Badges →
      </RouterLink>
    </div>

    <!-- Card Blanca (informativa) -->
    <div class="rounded-2xl p-6 bg-white/90 dark:bg-gray-800/90 shadow-lg">
      <h2 class="text-lg font-semibold mb-2">Get Started</h2>
      <p class="text-sm opacity-80">
        Add your skills, track your progress, and aim for new achievements.
      </p>

      <div class="mt-4 flex flex-wrap gap-2">
        <RouterLink
          to="/skills"
          class="px-4 py-2 rounded-xl bg-sky-600 text-white hover:opacity-90"
        >
          Manage Skills
        </RouterLink>
        <RouterLink
          to="/badges"
          class="px-4 py-2 rounded-xl bg-gray-900 text-white hover:opacity-90 dark:bg-gray-700"
        >
          Explore Badges
        </RouterLink>
      </div>
    </div>
  </section>
</template>
