'use client'

import { cn } from '@/lib/utils'
import { Home, BarChart3, User } from 'lucide-react'

interface NavigationProps {
  activeView: 'home' | 'stats' | 'profile'
  onViewChange: (view: 'home' | 'stats' | 'profile') => void
}

export function Navigation({ activeView, onViewChange }: NavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto max-w-2xl px-6">
        <div className="flex items-center justify-around py-4">
          <button
            onClick={() => onViewChange('home')}
            className={cn(
              'flex flex-col items-center gap-1 transition-colors',
              activeView === 'home' ? 'text-foreground' : 'text-muted-foreground'
            )}
          >
            <Home className="h-6 w-6" />
            <span className="text-xs font-medium">Home</span>
          </button>

          <button
            onClick={() => onViewChange('stats')}
            className={cn(
              'flex flex-col items-center gap-1 transition-colors',
              activeView === 'stats' ? 'text-foreground' : 'text-muted-foreground'
            )}
          >
            <BarChart3 className="h-6 w-6" />
            <span className="text-xs font-medium">Dashboard</span>
          </button>

          <button
            onClick={() => onViewChange('profile')}
            className={cn(
              'flex flex-col items-center gap-1 transition-colors',
              activeView === 'profile' ? 'text-foreground' : 'text-muted-foreground'
            )}
          >
            <User className="h-6 w-6" />
            <span className="text-xs font-medium">Profile</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
