'use client'

import { useMemo } from 'react'
import type { LogEntry } from '@/lib/log-types'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

interface TimelineChartProps {
  logs: LogEntry[]
}

export function TimelineChart({ logs }: TimelineChartProps) {
  const chartData = useMemo(() => {
    const logsWithTimestamp = logs.filter((log) => log.timestamp)
    if (logsWithTimestamp.length === 0) return []

    // Group logs by time buckets
    const buckets = new Map<string, { error: number; warn: number; info: number; debug: number }>()
    
    for (const log of logsWithTimestamp) {
      const timestamp = log.timestamp!
      const bucketKey = new Date(
        timestamp.getFullYear(),
        timestamp.getMonth(),
        timestamp.getDate(),
        timestamp.getHours(),
        Math.floor(timestamp.getMinutes() / 5) * 5
      ).toISOString()

      if (!buckets.has(bucketKey)) {
        buckets.set(bucketKey, { error: 0, warn: 0, info: 0, debug: 0 })
      }

      const bucket = buckets.get(bucketKey)!
      switch (log.level) {
        case 'ERROR':
          bucket.error++
          break
        case 'WARN':
          bucket.warn++
          break
        case 'INFO':
          bucket.info++
          break
        case 'DEBUG':
          bucket.debug++
          break
      }
    }

    return Array.from(buckets.entries())
      .map(([time, counts]) => ({
        time: new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        ...counts,
      }))
      .sort((a, b) => a.time.localeCompare(b.time))
  }, [logs])

  if (chartData.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border border-border bg-card">
        <p className="text-sm text-muted-foreground">No timestamp data available</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-4 text-sm font-medium text-foreground">Log Timeline</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chartData}>
          <XAxis
            dataKey="time"
            stroke="hsl(0, 0%, 40%)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="hsl(0, 0%, 40%)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            width={30}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(0, 0%, 14%)',
              border: '1px solid hsl(0, 0%, 25%)',
              borderRadius: '8px',
              color: 'hsl(0, 0%, 95%)',
            }}
          />
          <Area
            type="monotone"
            dataKey="error"
            stackId="1"
            stroke="hsl(25, 80%, 55%)"
            fill="hsl(25, 80%, 55%)"
            fillOpacity={0.6}
          />
          <Area
            type="monotone"
            dataKey="warn"
            stackId="1"
            stroke="hsl(45, 90%, 55%)"
            fill="hsl(45, 90%, 55%)"
            fillOpacity={0.6}
          />
          <Area
            type="monotone"
            dataKey="info"
            stackId="1"
            stroke="hsl(210, 70%, 55%)"
            fill="hsl(210, 70%, 55%)"
            fillOpacity={0.6}
          />
          <Area
            type="monotone"
            dataKey="debug"
            stackId="1"
            stroke="hsl(0, 0%, 50%)"
            fill="hsl(0, 0%, 50%)"
            fillOpacity={0.6}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
