import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const habit = await prisma.habit.findUnique({ where: { id } })
  if (!habit) {
    return NextResponse.json({ error: '習慣が見つかりません' }, { status: 404 })
  }

  await prisma.habit.delete({ where: { id } })

  return NextResponse.json({ success: true })
}
