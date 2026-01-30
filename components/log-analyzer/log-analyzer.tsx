'use client'

import { useState, useMemo, useCallback } from 'react'
import type { LogEntry, FilterState, LogStats } from '@/lib/log-types'
import { parseLogs, calculateStats, filterLogs } from '@/lib/log-parser'
import { FileUploader } from './file-uploader'
import { StatsCards } from './stats-cards'
import { FilterPanel } from './filter-panel'
import { LogViewer } from './log-viewer'
import { ExportPanel } from './export-panel'
import { LevelChart } from './level-chart'
import { TimelineChart } from './timeline-chart'
import { Terminal } from 'lucide-react'

const initialFilters: FilterState = {
  levels: [],
  searchPattern: '',
  isRegex: false,
  startDate: '',
  endDate: '',
}

export function LogAnalyzer() {
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [fileName, setFileName] = useState('')
  const [filters, setFilters] = useState<FilterState>(initialFilters)

  const handleFileLoad = useCallback((content: string, name: string) => {
    if (!content) {
      setLogs([])
      setFileName('')
      setFilters(initialFilters)
      return
    }
    
    const parsedLogs = parseLogs(content)
    setLogs(parsedLogs)
    setFileName(name)
    setFilters(initialFilters)
  }, [])

  const stats: LogStats = useMemo(() => calculateStats(logs), [logs])

  const filteredLogs = useMemo(() => {
    const startDate = filters.startDate ? new Date(filters.startDate) : undefined
    const endDate = filters.endDate ? new Date(filters.endDate) : undefined
    
    return filterLogs(
      logs,
      filters.levels,
      filters.searchPattern,
      filters.isRegex,
      startDate,
      endDate
    )
  }, [logs, filters])

  const filteredStats: LogStats = useMemo(() => calculateStats(filteredLogs), [filteredLogs])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Terminal className="h-5 w-5 text-foreground" />
            <h1 className="text-lg font-semibold text-foreground">Enock&apos;s Log Analyzer</h1>
          </div>
          {logs.length > 0 && (
            <ExportPanel logs={filteredLogs} fileName={fileName} />
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* File Upload Section */}
          <section>
            <FileUploader onFileLoad={handleFileLoad} />
          </section>

          {logs.length > 0 && (
            <>
              {/* Statistics Cards */}
              <section>
                <StatsCards stats={stats} />
              </section>

              {/* Charts Section */}
              <section className="grid gap-6 lg:grid-cols-2">
                <LevelChart stats={stats} />
                <TimelineChart logs={logs} />
              </section>

              {/* Filter Panel */}
              <section>
                <FilterPanel
                  filters={filters}
                  onFiltersChange={setFilters}
                  hasLogs={logs.length > 0}
                />
              </section>

              {/* Results Summary */}
              <section className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing{' '}
                  <span className="font-medium text-foreground">
                    {filteredLogs.length.toLocaleString()}
                  </span>{' '}
                  of{' '}
                  <span className="font-medium text-foreground">
                    {logs.length.toLocaleString()}
                  </span>{' '}
                  logs
                  {filteredStats.timeRange.start && filteredStats.timeRange.end && (
                    <span className="ml-2">
                      ({filteredStats.timeRange.start.toLocaleString()} -{' '}
                      {filteredStats.timeRange.end.toLocaleString()})
                    </span>
                  )}
                </p>
              </section>

              {/* Log Viewer */}
              <section>
                <LogViewer
                  logs={filteredLogs}
                  searchPattern={filters.searchPattern}
                  isRegex={filters.isRegex}
                />
              </section>
            </>
          )}

          {/* Empty State */}
          {logs.length === 0 && (
            <section className="flex flex-col items-center justify-center py-20">
              <Terminal className="mb-4 h-12 w-12 text-muted-foreground" />
              <h2 className="mb-2 text-lg font-medium text-foreground">No logs loaded</h2>
              <p className="text-sm text-muted-foreground">
                Upload a log file to start analyzing
              </p>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}
