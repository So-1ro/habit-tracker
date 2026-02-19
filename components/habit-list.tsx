'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { HabitCard } from './habit-card'
import { AddHabitDialog } from './add-habit-dialog'

interface Habit {
  id: string
  name: string
  completedDates: string[]
}

export function HabitList() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const fetchHabits = useCallback(async () => {
    try {
      const res = await fetch('/api/habits')
      if (res.ok) {
        const data = await res.json()
        setHabits(data)
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchHabits()
  }, [fetchHabits])

  const handleToggleDay = async (habitId: string, date: string) => {
    // Optimistic update
    setHabits(prev =>
      prev.map(habit => {
        if (habit.id !== habitId) return habit
        const has = habit.completedDates.some(
          d => d.slice(0, 10) === date.slice(0, 10)
        )
        return {
          ...habit,
          completedDates: has
            ? habit.completedDates.filter(d => d.slice(0, 10) !== date.slice(0, 10))
            : [...habit.completedDates, date],
        }
      })
    )

    const res = await fetch(`/api/habits/${habitId}/toggle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date }),
    })

    if (res.ok) {
      const updated = await res.json()
      setHabits(prev =>
        prev.map(h => (h.id === updated.id ? updated : h))
      )
    }
  }

  const handleAddHabit = async (name: string) => {
    const res = await fetch('/api/habits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    })

    if (res.ok) {
      const newHabit = await res.json()
      setHabits(prev => [...prev, newHabit])
    }
    setIsAddDialogOpen(false)
  }

  const handleDeleteHabit = async (habitId: string) => {
    setHabits(prev => prev.filter(h => h.id !== habitId))

    await fetch(`/api/habits/${habitId}`, { method: 'DELETE' })
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">読み込み中...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-normal tracking-tight text-foreground">
            track
          </h1>
          <p className="mt-1 text-4xl font-semibold tracking-tight text-foreground">
            your habit.
          </p>
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="h-12 w-12 rounded-full"
          onClick={() => setIsAddDialogOpen(true)}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>

      <div className="space-y-6">
        {habits.map(habit => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onToggleDay={handleToggleDay}
            onDelete={handleDeleteHabit}
          />
        ))}
        {habits.length === 0 && (
          <div className="rounded-3xl bg-card border border-border p-8 text-center">
            <p className="text-muted-foreground">
              まだ習慣がありません。+ ボタンから追加しましょう。
            </p>
          </div>
        )}
      </div>

      <AddHabitDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddHabit={handleAddHabit}
      />
    </div>
  )
}
