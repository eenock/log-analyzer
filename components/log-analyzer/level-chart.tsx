'use client'

import type { LogStats } from '@/lib/log-types'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

interface LevelChartProps {
  stats: LogStats
}

const COLORS = {
  error: 'hsl(25, 80%, 55%)',
  warn: 'hsl(45, 90%, 55%)',
  info: 'hsl(210, 70%, 55%)',
  debug: 'hsl(0, 0%, 50%)',
  unknown: 'hsl(0, 0%, 40%)',
}

export function LevelChart({ stats }: LevelChartProps) {
  const data = [
    { name: 'Error', value: stats.error, color: COLORS.error },
    { name: 'Warning', value: stats.warn, color: COLORS.warn },
    { name: 'Info', value: stats.info, color: COLORS.info },
    { name: 'Debug', value: stats.debug, color: COLORS.debug },
    { name: 'Unknown', value: stats.unknown, color: COLORS.unknown },
  ].filter((d) => d.value > 0)

  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border border-border bg-card">
        <p className="text-sm text-muted-foreground">No data to display</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-4 text-sm font-medium text-foreground">Log Level Distribution</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(0, 0%, 14%)',
              border: '1px solid hsl(0, 0%, 25%)',
              borderRadius: '8px',
              color: 'hsl(0, 0%, 95%)',
            }}
            formatter={(value: number | undefined) => [
              value?.toLocaleString() ?? '0',
              'Count',
            ]}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value) => <span style={{ color: 'hsl(0, 0%, 60%)' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}