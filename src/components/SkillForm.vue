<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSkillsStore } from '@/stores/skills'

const store = useSkillsStore()

const name = ref<string>('')
const level = ref<string>('') // capturamos como string desde el input
const submitting = ref(false)
const errorMsg = ref<string>('')

function normalizeLevel(raw: string): number {
  const n = Number(raw)
  if (Number.isNaN(n)) return 0
  return Math.min(5, Math.max(0, Math.round(n))) // [0,5]
}

const isValid = computed<boolean>(() => {
  const n = normalizeLevel(level.value)
  return name.value.trim().length > 0 && Number.isFinite(n) && n >= 0 && n <= 5
})

async function submit() {
  errorMsg.value = ''
  if (!isValid.value) {
    errorMsg.value = 'Please enter a valid name and a level between 0 and 5.'
    return
  }
  submitting.value = true
  try {
    await store.add({
      name: name.value.trim(),
      level: normalizeLevel(level.value),
    })
    clearForm()
  } catch (e: any) {
    errorMsg.value = e?.message ?? 'Failed to add skill. Please try again.'
  } finally {
    submitting.value = false
  }
}

function clearForm() {
  name.value = ''
  level.value = ''
  errorMsg.value = ''
}
</script>

<template>
  <form @submit.prevent="submit" class="grid gap-3" novalidate>
    <!-- Name -->
    <label class="grid gap-1">
      <span class="text-sm">Name</span>
      <input
        v-model="name"
        type="text"
        name="name"
        autocomplete="off"
        :disabled="submitting"
        placeholder="e.g., Vue, Git, SQL"
        class="px-3 py-2 rounded-xl bg-gray-100/70 dark:bg-gray-900/40 outline-none focus:ring-2 ring-sky-500 disabled:opacity-50"
        required
      />
    </label>

    <!-- Level -->
    <label class="grid gap-1">
      <span class="text-sm">Level (0–5)</span>
      <input
        v-model="level"
        type="number"
        name="level"
        inputmode="numeric"
        min="0"
        max="5"
        step="1"
        :disabled="submitting"
        placeholder="0 to 5"
        class="px-3 py-2 rounded-xl bg-gray-100/70 dark:bg-gray-900/40 outline-none focus:ring-2 ring-sky-500 disabled:opacity-50"
        required
      />
    </label>

    <!-- Actions -->
    <div class="flex items-center gap-2 mt-1">
      <button
        type="submit"
        :disabled="!isValid || submitting"
        class="px-4 py-2 rounded-xl bg-sky-600 text-white hover:opacity-90 disabled:opacity-50"
      >
        <span v-if="!submitting">Add</span>
        <span v-else>Adding…</span>
      </button>

      <button
        type="button"
        :disabled="submitting"
        @click="clearForm"
        class="px-3 py-2 rounded-xl bg-gray-900 text-white hover:opacity-90 dark:bg-gray-700 disabled:opacity-50"
      >
        Clear
      </button>
    </div>

    <!-- Errors -->
    <p v-if="errorMsg" class="text-sm text-rose-600" aria-live="polite">{{ errorMsg }}</p>
  </form>
</template>
