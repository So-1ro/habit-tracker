'use client'

import { cn } from '@/lib/utils'

interface HabitCardProps {
  habit: {
    id: string
    name: string
    completedDays: number[]
  }
  onToggleDay: (habitId: string, day: number) => void
}

const days = [
  { day: 10, label: 'M' },
  { day: 11, label: 'T' },
  { day: 12, label: 'W' },
  { day: 13, label: 'T' },
  { day: 14, label: 'F' },
  { day: 15, label: 'S' },
  { day: 16, label: 'S' },
]

export function HabitCard({ habit, onToggleDay }: HabitCardProps) {
  return (
    <div className="rounded-3xl bg-card border border-border p-8 transition-all hover:border-foreground/20">
      <div className="mb-6">
        <h3 className="text-3xl font-medium tracking-tight text-foreground">
          {habit.name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">jan</p>
      </div>

      <div className="flex items-center gap-3">
        {days.map(({ day, label }) => {
          const isCompleted = habit.completedDays.includes(day)
          return (
            <button
              key={day}
              onClick={() => onToggleDay(habit.id, day)}
              className={cn(
                'group flex flex-col items-center gap-2 transition-all',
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
                {day}
              </div>
              <span className="text-xs font-medium text-muted-foreground uppercase">
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
