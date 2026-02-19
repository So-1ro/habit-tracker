'use client'

import { useMemo } from 'react'
import { cn } from '@/lib/utils'
import { Trash2 } from 'lucide-react'
import {
  startOfWeek,
  eachDayOfInterval,
  endOfWeek,
  format,
  getDate,
} from 'date-fns'

interface HabitCardProps {
  habit: {
    id: string
    name: string
    completedDates: string[]
  }
  onToggleDay: (habitId: string, date: string) => void
  onDelete: (habitId: string) => void
}

const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export function HabitCard({ habit, onToggleDay, onDelete }: HabitCardProps) {
  const weekDays = useMemo(() => {
    const now = new Date()
    const weekStart = startOfWeek(now, { weekStartsOn: 1 })
    const weekEnd = endOfWeek(now, { weekStartsOn: 1 })
    return eachDayOfInterval({ start: weekStart, end: weekEnd })
  }, [])

  const monthLabel = format(weekDays[0], 'MMM').toLowerCase()

  const completedSet = useMemo(() => {
    return new Set(habit.completedDates.map(d => d.slice(0, 10)))
  }, [habit.completedDates])

  return (
    <div className="group rounded-3xl bg-card border border-border p-8 transition-all hover:border-foreground/20">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-3xl font-medium tracking-tight text-foreground">
            {habit.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{monthLabel}</p>
        </div>
        <button
          onClick={() => onDelete(habit.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        {weekDays.map((day, i) => {
          const dateStr = format(day, 'yyyy-MM-dd')
          const isCompleted = completedSet.has(dateStr)
          return (
            <button
              key={dateStr}
              onClick={() => onToggleDay(habit.id, dateStr)}
              className={cn(
                'group/day flex flex-col items-center gap-2 transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full'
              )}
            >
              <div
                className={cn(
                  'flex h-14 w-14 items-center justify-center rounded-full text-lg font-medium transition-all',
                  isCompleted
                    ? 'bg-foreground text-background'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                )}
              >
                {getDate(day)}
              </div>
              <span className="text-xs font-medium text-muted-foreground uppercase">
                {dayLabels[i]}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
