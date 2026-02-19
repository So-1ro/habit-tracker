import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const habits = await prisma.habit.findMany({
    include: { completions: true },
    orderBy: { createdAt: 'asc' },
  })

  const result = habits.map((habit) => ({
    id: habit.id,
    name: habit.name,
    completedDates: habit.completions.map((c) => c.date.toISOString()),
  }))

  return NextResponse.json(result)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const name = typeof body.name === 'string' ? body.name.trim() : ''

  if (!name) {
    return NextResponse.json({ error: '習慣名は必須です' }, { status: 400 })
  }

  const habit = await prisma.habit.create({
    data: { name },
  })

  return NextResponse.json(
    { id: habit.id, name: habit.name, completedDates: [] },
    { status: 201 }
  )
}
