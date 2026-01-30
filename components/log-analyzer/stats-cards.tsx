'use client'

import type { LogStats } from '@/lib/log-types'
import { AlertCircle, AlertTriangle, Info, Bug, FileText } from 'lucide-react'

interface StatsCardsProps {
  stats: LogStats
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      label: 'Total Logs',
      value: stats.total,
      icon: FileText,
      color: 'text-foreground',
      bgColor: 'bg-muted',
    },
    {
      label: 'Errors',
      value: stats.error,
      icon: AlertCircle,
      color: 'text-log-error',
      bgColor: 'bg-log-error/10',
    },
    {
      label: 'Warnings',
      value: stats.warn,
      icon: AlertTriangle,
      color: 'text-log-warn',
      bgColor: 'bg-log-warn/10',
    },
    {
      label: 'Info',
      value: stats.info,
      icon: Info,
      color: 'text-log-info',
      bgColor: 'bg-log-info/10',
    },
    {
      label: 'Debug',
      value: stats.debug,
      icon: Bug,
      color: 'text-log-debug',
      bgColor: 'bg-log-debug/10',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex items-center gap-3 rounded-lg border border-border bg-card p-4"
        >
          <div className={`rounded-lg p-2 ${card.bgColor}`}>
            <card.icon className={`h-4 w-4 ${card.color}`} />
          </div>
          <div>
            <p className="text-2xl font-semibold tabular-nums">{card.value.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">{card.label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
