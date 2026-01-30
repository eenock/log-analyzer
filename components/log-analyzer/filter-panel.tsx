'use client'

import { useState } from 'react'
import type { FilterState, LogLevel } from '@/lib/log-types'
import { Search, Regex, Calendar, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface FilterPanelProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  hasLogs: boolean
}

const LOG_LEVELS: { level: LogLevel; label: string; color: string }[] = [
  { level: 'ERROR', label: 'Error', color: 'bg-log-error text-background' },
  { level: 'WARN', label: 'Warn', color: 'bg-log-warn text-background' },
  { level: 'INFO', label: 'Info', color: 'bg-log-info text-background' },
  { level: 'DEBUG', label: 'Debug', color: 'bg-log-debug text-background' },
]

export function FilterPanel({ filters, onFiltersChange, hasLogs }: FilterPanelProps) {
  const [regexError, setRegexError] = useState<string | null>(null)

  const toggleLevel = (level: LogLevel) => {
    const newLevels = filters.levels.includes(level)
      ? filters.levels.filter((l) => l !== level)
      : [...filters.levels, level]
    onFiltersChange({ ...filters, levels: newLevels })
  }

  const handleSearchChange = (value: string) => {
    setRegexError(null)
    if (filters.isRegex && value) {
      try {
        new RegExp(value)
      } catch (e) {
        setRegexError('Invalid regex pattern')
      }
    }
    onFiltersChange({ ...filters, searchPattern: value })
  }

  const toggleRegex = () => {
    setRegexError(null)
    onFiltersChange({ ...filters, isRegex: !filters.isRegex })
  }

  const clearFilters = () => {
    setRegexError(null)
    onFiltersChange({
      levels: [],
      searchPattern: '',
      isRegex: false,
      startDate: '',
      endDate: '',
    })
  }

  const hasActiveFilters = filters.levels.length > 0 || filters.searchPattern || filters.startDate || filters.endDate

  return (
    <div className="space-y-4 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-medium text-foreground">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-7 text-xs">
            <X className="mr-1 h-3 w-3" />
            Clear all
          </Button>
        )}
      </div>

      {/* Log Level Filters */}
      <div className="space-y-2">
        <label className="text-xs text-muted-foreground">Log Level</label>
        <div className="flex flex-wrap gap-2">
          {LOG_LEVELS.map(({ level, label, color }) => {
            const isActive = filters.levels.includes(level)
            return (
              <button
                key={level}
                onClick={() => toggleLevel(level)}
                disabled={!hasLogs}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-all',
                  isActive
                    ? color
                    : 'border border-border bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Search Pattern */}
      <div className="space-y-2">
        <label className="text-xs text-muted-foreground">Search Pattern</label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder={filters.isRegex ? 'Enter regex pattern...' : 'Search logs...'}
              value={filters.searchPattern}
              onChange={(e) => handleSearchChange(e.target.value)}
              disabled={!hasLogs}
              className={cn(
                'pl-9 font-mono text-sm',
                regexError && 'border-destructive focus-visible:ring-destructive'
              )}
            />
          </div>
          <Button
            variant={filters.isRegex ? 'default' : 'outline'}
            size="icon"
            onClick={toggleRegex}
            disabled={!hasLogs}
            title="Toggle regex mode"
          >
            <Regex className="h-4 w-4" />
          </Button>
        </div>
        {regexError && <p className="text-xs text-destructive">{regexError}</p>}
      </div>

      {/* Date Range */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs text-muted-foreground">Start Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="datetime-local"
              value={filters.startDate}
              onChange={(e) => onFiltersChange({ ...filters, startDate: e.target.value })}
              disabled={!hasLogs}
              className="pl-9 text-sm"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs text-muted-foreground">End Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="datetime-local"
              value={filters.endDate}
              onChange={(e) => onFiltersChange({ ...filters, endDate: e.target.value })}
              disabled={!hasLogs}
              className="pl-9 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
