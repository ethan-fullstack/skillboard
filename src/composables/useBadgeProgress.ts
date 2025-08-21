import type { Skill } from '@/stores/skills'

export type BadgeProgress = {
  id: string
  name: string
  description: string
  current: number
  target: number
  progress: number // 0..100
  unlocked: boolean
}

export function useBadgeProgress(skills: Skill[]): BadgeProgress[] {
  const levels = skills.map((s) => Number(s.level || 0))
  const total = skills.length
  const avg = total ? levels.reduce((a, n) => a + n, 0) / total : 0
  const count5 = levels.filter((n) => n >= 5).length
  const count4 = levels.filter((n) => n >= 4).length
  const count3 = levels.filter((n) => n >= 3).length

  const clamp = (x: number, min = 0, max = 100) => Math.max(min, Math.min(max, x))

  const defs = [
    {
      id: 'b1',
      name: 'Well-Rounded',
      description: 'Average ≥ 3.5',
      current: avg,
      target: 3.5,
      ratio: avg / 3.5,
    },
    {
      id: 'b2',
      name: 'Mastermind',
      description: 'Average ≥ 4.5',
      current: avg,
      target: 4.5,
      ratio: avg / 4.5,
    },
    {
      id: 'b3',
      name: 'Expert Trio',
      description: '3+ skills at level 5',
      current: count5,
      target: 3,
      ratio: count5 / 3,
    },
    {
      id: 'b4',
      name: 'Perfectionist',
      description: '5+ skills at level 5',
      current: count5,
      target: 5,
      ratio: count5 / 5,
    },
    {
      id: 'b5',
      name: 'Climber',
      description: '5+ skills at level ≥ 4',
      current: count4,
      target: 5,
      ratio: count4 / 5,
    },
    {
      id: 'b6',
      name: 'High Achiever',
      description: '8+ skills at level ≥ 4',
      current: count4,
      target: 8,
      ratio: count4 / 8,
    },
    {
      id: 'b7',
      name: 'Persistent',
      description: '8+ skills tracked',
      current: total,
      target: 8,
      ratio: total / 8,
    },
    {
      id: 'b8',
      name: 'Generalist',
      description: '10+ skills tracked',
      current: total,
      target: 10,
      ratio: total / 10,
    },
    {
      id: 'b9',
      name: 'Marathon',
      description: '15+ skills tracked',
      current: total,
      target: 15,
      ratio: total / 15,
    },
    {
      id: 'b10',
      name: 'Steady Growth',
      description: '6+ skills at level ≥ 3',
      current: count3,
      target: 6,
      ratio: count3 / 6,
    },
  ] as const

  return defs.map((d) => {
    const progress = clamp(Math.round(d.ratio * 100))
    const unlocked = d.current >= d.target
    return {
      id: d.id,
      name: d.name,
      description: d.description,
      current: Number(d.current.toFixed(2)),
      target: d.target,
      progress,
      unlocked,
    }
  })
}
