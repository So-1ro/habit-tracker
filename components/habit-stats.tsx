'use client'

export function HabitStats() {
  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
  const dates = [23, 24, 25, 26, 27, 28, 29]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">
          Dashboard
        </h1>
      </div>

      <div className="rounded-3xl bg-card border border-border p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-medium text-foreground">This week</h2>
          <p className="text-sm text-muted-foreground">Jan 23 - Jan 29</p>
        </div>

        <div className="grid grid-cols-7 gap-3">
          {weekDays.map((day, i) => (
            <div key={i} className="flex flex-col gap-2">
              <div className="text-center text-xs font-medium text-muted-foreground uppercase">
                {day}
              </div>
              <div className="text-center text-sm text-foreground">
                {dates[i]}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-7 gap-3">
          {[...Array(7)].map((_, i) => {
            const isActive = i <= 2
            return (
              <div
                key={i}
                className={`aspect-square rounded-2xl transition-all ${
                  isActive ? 'bg-foreground' : 'bg-muted'
                }`}
              />
            )
          })}
        </div>

        <div className="mt-4 grid grid-cols-7 gap-3">
          {[...Array(7)].map((_, i) => {
            const isActive = i <= 4
            return (
              <div
                key={i}
                className={`aspect-square rounded-2xl transition-all ${
                  isActive ? 'bg-foreground' : 'bg-muted'
                }`}
              />
            )
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-card border border-border p-6">
          <p className="text-sm text-muted-foreground">Total Habits</p>
          <p className="mt-2 text-4xl font-semibold text-foreground">12</p>
        </div>
        <div className="rounded-3xl bg-card border border-border p-6">
          <p className="text-sm text-muted-foreground">Completion Rate</p>
          <p className="mt-2 text-4xl font-semibold text-foreground">78%</p>
        </div>
      </div>

      <div className="rounded-3xl bg-card border border-border p-8">
        <h3 className="mb-6 text-xl font-medium text-foreground">Weekly Progress</h3>
        <div className="space-y-4">
          {[
            { name: 'sleep 8hrs', progress: 85 },
            { name: 'meditate', progress: 65 },
            { name: 'exercise', progress: 70 },
          ].map((habit) => (
            <div key={habit.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-base font-medium text-foreground">{habit.name}</p>
                <p className="text-sm text-muted-foreground">{habit.progress}%</p>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-foreground transition-all"
                  style={{ width: `${habit.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
