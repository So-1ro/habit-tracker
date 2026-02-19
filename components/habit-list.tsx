'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { HabitCard } from './habit-card'
import { AddHabitDialog } from './add-habit-dialog'

const initialHabits = [
  { id: '1', name: 'sleep 8hrs', completedDays: [10, 11, 12] },
  { id: '2', name: 'meditate', completedDays: [10, 12] },
  { id: '3', name: 'exercise', completedDays: [10, 11] },
]

export function HabitList() {
  const [habits, setHabits] = useState(initialHabits)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const handleToggleDay = (habitId: string, day: number) => {
    setHabits(prev => 
      prev.map(habit => {
        if (habit.id === habitId) {
          const completedDays = habit.completedDays.includes(day)
            ? habit.completedDays.filter(d => d !== day)
            : [...habit.completedDays, day].sort((a, b) => a - b)
          return { ...habit, completedDays }
        }
        return habit
      })
    )
  }

  const handleAddHabit = (name: string) => {
    const newHabit = {
      id: Date.now().toString(),
      name,
      completedDays: []
    }
    setHabits(prev => [...prev, newHabit])
    setIsAddDialogOpen(false)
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
          />
        ))}
      </div>

      <AddHabitDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddHabit={handleAddHabit}
      />
    </div>
  )
}
