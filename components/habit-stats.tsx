'use client'

import { useState, useEffect } from 'react'

interface StatsData {
  totalHabits: number
  completionRate: number
  weeklyProgress: { name: string; progress: number }[]
  week: {
    start: string
    end: string
    dates: { date: string; dayOfMonth: number; label: string }[]
  }
  habitWeekGrid: {
    name: string
    days: boolean[]
  }[]
}

export function HabitStats() {
  const [stats, setStats] = useState<StatsData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/stats')
        if (res.ok) {
          setStats(await res.json())
        }
      } finally {
        setIsLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">読み込み中...</p>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">データを取得できませんでした</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">
          Dashboard
        </h1>
      </div>

      <div className="rounded-3xl bg-card border border-border p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-medium text-foreground">This week</h2>
          <p className="text-sm text-muted-foreground">
            {stats.week.start} - {stats.week.end}
          </p>
        </div>

        <div className="grid grid-cols-7 gap-3">
          {stats.week.dates.map((d) => (
            <div key={d.date} className="flex flex-col gap-2">
              <div className="text-center text-xs font-medium text-muted-foreground uppercase">
                {d.label}
              </div>
              <div className="text-center text-sm text-foreground">
                {d.dayOfMonth}
              </div>
            </div>
          ))}
        </div>

        {stats.habitWeekGrid.map((habit) => (
          <div key={habit.name} className="mt-4 grid grid-cols-7 gap-3">
            {habit.days.map((isActive, i) => (
              <div
                key={i}
                className={`aspect-square rounded-2xl transition-all ${
                  isActive ? 'bg-foreground' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        ))}

        {stats.habitWeekGrid.length === 0 && (
          <p className="mt-4 text-sm text-muted-foreground text-center">
            習慣を追加するとここに表示されます
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-card border border-border p-6">
          <p className="text-sm text-muted-foreground">Total Habits</p>
          <p className="mt-2 text-4xl font-semibold text-foreground">
            {stats.totalHabits}
          </p>
        </div>
        <div className="rounded-3xl bg-card border border-border p-6">
          <p className="text-sm text-muted-foreground">Completion Rate</p>
          <p className="mt-2 text-4xl font-semibold text-foreground">
            {stats.completionRate}%
          </p>
        </div>
      </div>

      {stats.weeklyProgress.length > 0 && (
        <div className="rounded-3xl bg-card border border-border p-8">
          <h3 className="mb-6 text-xl font-medium text-foreground">Weekly Progress</h3>
          <div className="space-y-4">
            {stats.weeklyProgress.map((habit) => (
              <div key={habit.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-base font-medium text-foreground">{habit.name}</p>
                  <p className="text-sm text-muted-foreground">{habit.progress}%</p>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-foreground transition-all"
                    style={{ width: `${habit.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
