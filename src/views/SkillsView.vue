<script setup lang="ts">
import SkillForm from '../components/SkillForm.vue'
import SkillList from '../components/SkillList.vue'
import { onMounted } from 'vue'
import { useSkillsStore } from '@/stores/skills'

const skills = useSkillsStore()
onMounted(() => {
  skills.fetchAll()
})
</script>

<template>
  <section class="grid gap-6 md:grid-cols-[1fr,1.2fr]">
    <div class="rounded-2xl p-6 bg-white/90 dark:bg-gray-800/90 shadow-lg">
      <h2 class="text-lg font-semibold mb-3">Add Skill</h2>
      <SkillForm />
    </div>

    <div class="rounded-2xl p-6 bg-white/90 dark:bg-gray-800/90 shadow-lg">
      <div class="flex items-center justify-between mb-3">
        <h2 class="text-lg font-semibold">Skills</h2>
        <span class="text-sm opacity-70">Avg: {{ skills.averageLevel.toFixed(2) }}</span>
      </div>
      <SkillList />
    </div>
  </section>
</template>
