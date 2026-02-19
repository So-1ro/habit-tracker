'use client'

import { useState } from 'react'
import { HabitList } from '@/components/habit-list'
import { HabitStats } from '@/components/habit-stats'
import { Navigation } from '@/components/navigation'

export default function HabitTrackerPage() {
  const [activeView, setActiveView] = useState<'home' | 'stats' | 'profile'>('home')

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-6 py-8 pb-24">
        {activeView === 'home' && <HabitList />}
        {activeView === 'stats' && <HabitStats />}
        {activeView === 'profile' && (
          <div className="flex min-h-[70vh] items-center justify-center">
            <p className="text-muted-foreground text-balance text-center">プロフィール画面</p>
          </div>
        )}
      </div>
      <Navigation activeView={activeView} onViewChange={setActiveView} />
    </div>
  )
}
