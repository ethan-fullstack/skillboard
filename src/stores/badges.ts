import { defineStore } from 'pinia'
import { http } from '@/api/http'

export type Badge = { id: string; name: string; description: string }

export const useBadgesStore = defineStore('badges', {
  state: () => ({
    badges: [] as Badge[],
    loading: false as boolean,
  }),
  actions: {
    async refresh() {
      this.loading = true
      try {
        this.badges = (await http.get<Badge[]>('/badges')).data
      } finally {
        this.loading = false
      }
    },
  },
})
