'use client'

import React from "react"

import { useRef, useEffect, useState } from 'react'
import type { LogEntry, LogLevel } from '@/lib/log-types'
import { cn } from '@/lib/utils'

interface LogViewerProps {
  logs: LogEntry[]
  searchPattern: string
  isRegex: boolean
}

const levelStyles: Record<LogLevel, string> = {
  ERROR: 'text-log-error',
  WARN: 'text-log-warn',
  INFO: 'text-log-info',
  DEBUG: 'text-log-debug',
  UNKNOWN: 'text-muted-foreground',
}

const levelBadgeStyles: Record<LogLevel, string> = {
  ERROR: 'bg-log-error/20 text-log-error',
  WARN: 'bg-log-warn/20 text-log-warn',
  INFO: 'bg-log-info/20 text-log-info',
  DEBUG: 'bg-log-debug/20 text-log-debug',
  UNKNOWN: 'bg-muted text-muted-foreground',
}

function highlightMatch(text: string, pattern: string, isRegex: boolean): React.ReactNode {
  if (!pattern) return text

  try {
    const regex = isRegex ? new RegExp(`(${pattern})`, 'gi') : new RegExp(`(${pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    const parts = text.split(regex)
    
    return parts.map((part, i) => {
      if (regex.test(part)) {
        return (
          <mark key={i} className="rounded bg-chart-3/30 px-0.5 text-chart-3">
            {part}
          </mark>
        )
      }
      return part
    })
  } catch {
    return text
  }
}

export function LogViewer({ logs, searchPattern, isRegex }: LogViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 100 })
  const itemHeight = 36

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollTop = container.scrollTop
      const viewportHeight = container.clientHeight
      const start = Math.floor(scrollTop / itemHeight)
      const visibleCount = Math.ceil(viewportHeight / itemHeight)
      const buffer = 20

      setVisibleRange({
        start: Math.max(0, start - buffer),
        end: Math.min(logs.length, start + visibleCount + buffer),
      })
    }

    handleScroll()
    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [logs.length])

  if (logs.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border border-border bg-card">
        <p className="text-sm text-muted-foreground">No logs to display</p>
      </div>
    )
  }

  const totalHeight = logs.length * itemHeight
  const offsetY = visibleRange.start * itemHeight
  const visibleLogs = logs.slice(visibleRange.start, visibleRange.end)

  return (
    <div
      ref={containerRef}
      className="h-125 overflow-auto rounded-lg border border-border bg-card"
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {visibleLogs.map((log) => (
            <div
              key={log.id}
              className={cn(
                'flex items-start gap-3 border-b border-border/50 px-4 py-2 font-mono text-sm transition-colors hover:bg-muted/50',
                levelStyles[log.level]
              )}
              style={{ height: itemHeight }}
            >
              <span className="w-12 shrink-0 text-right text-xs text-muted-foreground">
                {log.lineNumber}
              </span>
              {log.timestamp && (
                <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">
                  {log.timestamp.toLocaleTimeString()}
                </span>
              )}
              <span
                className={cn(
                  'w-16 shrink-0 rounded px-1.5 py-0.5 text-center text-xs font-medium',
                  levelBadgeStyles[log.level]
                )}
              >
                {log.level}
              </span>
              <span className="min-w-0 flex-1 truncate">
                {highlightMatch(log.message, searchPattern, isRegex)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
