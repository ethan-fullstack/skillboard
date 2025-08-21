// src/stores/skills.ts
import { defineStore } from 'pinia'
import { http } from '@/api/http'

export type Skill = { id: string; name: string; level: number }

export const useSkillsStore = defineStore('skills', {
  state: () => ({
    skills: [] as Skill[],
    loading: false as boolean,
    error: '' as string | '',
  }),

  getters: {
    // Seguro incluso si skills no es un array válido
    averageLevel: (s): number => {
      if (!Array.isArray(s.skills) || s.skills.length === 0) return 0
      return s.skills.reduce((acc, x) => acc + Number(x.level || 0), 0) / s.skills.length
    },
    topSkills: (s): Skill[] =>
      Array.isArray(s.skills) ? s.skills.filter((x) => (x.level ?? 0) >= 4) : [],
  },

  actions: {
    _ensureArray(payload: unknown): Skill[] {
      // Defensa adicional por si el mock/LS devolviera algo corrupto
      if (!Array.isArray(payload)) return []
      // Normaliza tipos mínimos
      return payload.map((it) => ({
        id: String((it as any).id ?? crypto.randomUUID()),
        name: String((it as any).name ?? ''),
        level: Number((it as any).level ?? 0),
      }))
    },

    async fetchAll() {
      this.loading = true
      this.error = ''
      try {
        const res = await http.get<unknown>('/skills')
        this.skills = this._ensureArray(res.data)
      } catch (e: any) {
        this.error = e?.message ?? 'Failed to load skills'
        this.skills = []
      } finally {
        this.loading = false
      }
    },

    async add(payload: Omit<Skill, 'id'>) {
      this.error = ''
      const body = { name: String(payload.name).trim(), level: Number(payload.level) || 0 }
      const created = (await http.post<Skill>('/skills', body)).data
      // Insert controlado
      this.skills = [...this.skills, created]
    },

    async update(id: string, patch: Partial<Omit<Skill, 'id'>>) {
      this.error = ''
      const normalized = {
        ...(patch.name !== undefined ? { name: String(patch.name) } : {}),
        ...(patch.level !== undefined ? { level: Number(patch.level) } : {}),
      }
      const updated = (await http.patch<Skill>(`/skills/${id}`, normalized)).data

      // Evita (Skill | undefined)[]
      const idx = this.skills.findIndex((s) => s.id === id)
      if (idx !== -1) {
        // Reemplazo in-place para mantener reactividad
        this.skills[idx] = updated
      } else {
        // Si no estaba (edge), lo agregamos para consistencia
        this.skills = [...this.skills, updated]
      }
    },

    async remove(id: string) {
      this.error = ''
      const res = await http.delete(`/skills/${id}`)
      if (res.status === 204) {
        this.skills = this.skills.filter((s) => s.id !== id)
      }
    },

    // Utilidad opcional por si quieres limpiar estado rápido en clase
    reset() {
      this.skills = []
      this.loading = false
      this.error = ''
    },
  },
})
