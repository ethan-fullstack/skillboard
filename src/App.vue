<template>
  <div
    class="min-h-screen grid grid-rows-[auto,1fr] bg-gray-50 dark:bg-[#0f172a] text-gray-900 dark:text-gray-100"
  >
    <header class="sticky top-4 z-10 flex justify-center px-4">
      <div class="pointer-events-none">
        <nav
          class="pointer-events-auto inline-flex items-center gap-2 h-12 px-3 sm:px-4 rounded-full bg-white/10 dark:bg-white/5 backdrop-blur-xl ring-1 ring-white/20 dark:ring-white/10"
          aria-label="Primary"
        >
          <div class="inline-flex items-center gap-2 pr-1">
            <div
              class="size-6 sm:size-7 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500"
            ></div>
            <span class="hidden sm:inline font-semibold text-sm">SkillBoard</span>
          </div>

          <div class="inline-flex items-center gap-1 sm:gap-2">
            <RouterLink
              v-for="link in links"
              :key="link.to"
              :to="link.to"
              custom
              v-slot="{ navigate, href, isExactActive }"
            >
              <a
                :href="href"
                @click="navigate"
                :aria-current="isExactActive ? 'page' : undefined"
                class="inline-flex items-center px-3 h-8 rounded-full text-sm transition hover:bg-white/15"
                :class="
                  isExactActive
                    ? 'bg-white/20 dark:bg-white/10 ring-1 ring-white/25 dark:ring-white/15 font-medium'
                    : 'bg-transparent text-white/90 dark:text-white/85'
                "
              >
                {{ link.label }}
              </a>
            </RouterLink>
          </div>
        </nav>
      </div>
    </header>

    <!-- Contenido -->
    <main class="mx-auto w-full max-w-6xl p-4 md:p-6">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
const links = [
  { to: '/', label: 'Home' },
  { to: '/skills', label: 'Skills' },
  { to: '/badges', label: 'Badges' },
]
</script>
