import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()
  const dateStr = body.date

  if (!dateStr || typeof dateStr !== 'string') {
    return NextResponse.json({ error: '日付は必須です' }, { status: 400 })
  }

  const habit = await prisma.habit.findUnique({ where: { id } })
  if (!habit) {
    return NextResponse.json({ error: '習慣が見つかりません' }, { status: 404 })
  }

  const date = new Date(dateStr)
  date.setUTCHours(0, 0, 0, 0)

  const existing = await prisma.habitCompletion.findUnique({
    where: { habitId_date: { habitId: id, date } },
  })

  if (existing) {
    await prisma.habitCompletion.delete({ where: { id: existing.id } })
  } else {
    await prisma.habitCompletion.create({
      data: { habitId: id, date },
    })
  }

  const completions = await prisma.habitCompletion.findMany({
    where: { habitId: id },
  })

  return NextResponse.json({
    id: habit.id,
    name: habit.name,
    completedDates: completions.map((c) => c.date.toISOString()),
  })
}
