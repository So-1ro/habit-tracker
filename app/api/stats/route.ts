import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import {
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  getDay,
} from 'date-fns'

export async function GET() {
  const now = new Date()
  const weekStart = startOfWeek(now, { weekStartsOn: 1 }) // Monday
  const weekEnd = endOfWeek(now, { weekStartsOn: 1 })
  weekStart.setUTCHours(0, 0, 0, 0)
  weekEnd.setUTCHours(23, 59, 59, 999)

  const habits = await prisma.habit.findMany({
    include: {
      completions: {
        where: {
          date: { gte: weekStart, lte: weekEnd },
        },
      },
    },
    orderBy: { createdAt: 'asc' },
  })

  const totalHabits = habits.length
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd })

  // Per-habit weekly progress
  const weeklyProgress = habits.map((habit) => {
    const completedCount = habit.completions.length
    const progress = weekDays.length > 0
      ? Math.round((completedCount / weekDays.length) * 100)
      : 0
    return { name: habit.name, progress }
  })

  // Day-by-day grid: for each habit, which days of the week are completed
  const dayLabels = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
  const dates = weekDays.map((d) => ({
    date: format(d, 'yyyy-MM-dd'),
    dayOfMonth: d.getDate(),
    label: dayLabels[((getDay(d) + 6) % 7)], // convert Sun=0 to Mon=0
  }))

  const habitWeekGrid = habits.map((habit) => {
    const completedDateSet = new Set(
      habit.completions.map((c) => format(c.date, 'yyyy-MM-dd'))
    )
    return {
      name: habit.name,
      days: dates.map((d) => completedDateSet.has(d.date)),
    }
  })

  // Overall completion rate
  const totalPossible = totalHabits * weekDays.length
  const totalCompleted = habits.reduce((sum, h) => sum + h.completions.length, 0)
  const completionRate = totalPossible > 0
    ? Math.round((totalCompleted / totalPossible) * 100)
    : 0

  return NextResponse.json({
    totalHabits,
    completionRate,
    weeklyProgress,
    week: {
      start: format(weekStart, 'MMM d'),
      end: format(weekEnd, 'MMM d'),
      dates,
    },
    habitWeekGrid,
  })
}
