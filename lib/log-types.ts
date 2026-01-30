export type LogLevel = 'ERROR' | 'WARN' | 'INFO' | 'DEBUG' | 'UNKNOWN'

export interface LogEntry {
    id: string
    timestamp: Date | null
    level: LogLevel
    message: string
    raw: string
    lineNumber: number
}

export interface LogStats {
    total: number
    error: number
    warn: number
    info: number
    debug: number
    unknown: number
    timeRange: {
        start: Date | null
        end: Date | null
    }
}

export interface FilterState {
    levels: LogLevel[]
    searchPattern: string
    isRegex: boolean
    startDate: string
    endDate: string
}
