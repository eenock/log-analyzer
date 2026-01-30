import type { LogEntry, LogLevel, LogStats } from './log-types';

// Common timestamp patterns
const timestampPatterns = [
    // ISO 8601: 2024-01-15T10:30:00.000Z
    /(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?(?:Z|[+-]\d{2}:?\d{2})?)/,
    // Common log format: 2024-01-15 10:30:00
    /(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}(?:\.\d{3})?)/,
    // Apache/Nginx format: [15/Jan/2024:10:30:00 +0000]
    /\[(\d{2}\/\w{3}\/\d{4}:\d{2}:\d{2}:\d{2}\s+[+-]\d{4})\]/,
    // Syslog format: Jan 15 10:30:00
    /^(\w{3}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2})/,
    // Unix timestamp: 1705315800
    /^(\d{10,13})\b/,
]

// Log level patterns
const levelPatterns: Record<LogLevel, RegExp> = {
    ERROR: /\b(ERROR|ERR|FATAL|CRITICAL|SEVERE)\b/i,
    WARN: /\b(WARN|WARNING)\b/i,
    INFO: /\b(INFO|NOTICE)\b/i,
    DEBUG: /\b(DEBUG|TRACE|VERBOSE)\b/i,
    UNKNOWN: /^$/,
}

function parseTimestamp(line: string): Date | null {
    for (const pattern of timestampPatterns) {
        const match = line.match(pattern)
        if (match) {
            const dateStr = match[1]

            // Handle Unix timestamp
            if (/^\d{10,13}$/.test(dateStr)) {
                const timestamp = dateStr.length === 13 ? parseInt(dateStr) : parseInt(dateStr) * 1000
                return new Date(timestamp)
            }

            // Handle Apache/Nginx format
            if (dateStr.includes('/')) {
                const parsed = dateStr.replace(/:/, ' ').replace(/(\d{2})\/(\w{3})\/(\d{4})/, '$2 $1, $3')
                const date = new Date(parsed)
                if (!isNaN(date.getTime())) return date
            }

            // Handle syslog format (add current year)
            if (/^\w{3}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2}$/.test(dateStr)) {
                const date = new Date(`${dateStr} ${new Date().getFullYear()}`)
                if (!isNaN(date.getTime())) return date
            }

            // Try direct parsing
            const date = new Date(dateStr)
            if (!isNaN(date.getTime())) return date
        }
    }
    return null
}

function parseLevel(line: string): LogLevel {
    for (const [level, pattern] of Object.entries(levelPatterns)) {
        if (level === 'UNKNOWN') continue
        if (pattern.test(line)) return level as LogLevel
    }
    return 'UNKNOWN'
}

export function parseLogs(content: string): LogEntry[] {
    const lines = content.split('\n').filter(line => line.trim())

    return lines.map((line, index) => ({
        id: `log-${index}-${Date.now()}`,
        timestamp: parseTimestamp(line),
        level: parseLevel(line),
        message: line.trim(),
        raw: line,
        lineNumber: index + 1,
    }))
}

export function calculateStats(logs: LogEntry[]): LogStats {
    const stats: LogStats = {
        total: logs.length,
        error: 0,
        warn: 0,
        info: 0,
        debug: 0,
        unknown: 0,
        timeRange: {
            start: null,
            end: null,
        },
    }

    const timestamps: Date[] = []

    for (const log of logs) {
        switch (log.level) {
            case 'ERROR':
                stats.error++
                break
            case 'WARN':
                stats.warn++
                break
            case 'INFO':
                stats.info++
                break
            case 'DEBUG':
                stats.debug++
                break
            default:
                stats.unknown++
        }

        if (log.timestamp) {
            timestamps.push(log.timestamp)
        }
    }

    if (timestamps.length > 0) {
        timestamps.sort((a, b) => a.getTime() - b.getTime())
        stats.timeRange.start = timestamps[0]
        stats.timeRange.end = timestamps[timestamps.length - 1]
    }

    return stats
}

export function filterLogs(
    logs: LogEntry[],
    levels: LogLevel[],
    searchPattern: string,
    isRegex: boolean,
    startDate?: Date,
    endDate?: Date
): LogEntry[] {
    return logs.filter(log => {
        // Filter by level
        if (levels.length > 0 && !levels.includes(log.level)) {
            return false
        }

        // Filter by search pattern
        if (searchPattern) {
            try {
                if (isRegex) {
                    const regex = new RegExp(searchPattern, 'i')
                    if (!regex.test(log.message)) return false
                } else {
                    if (!log.message.toLowerCase().includes(searchPattern.toLowerCase())) {
                        return false
                    }
                }
            } catch {
                // Invalid regex, fall back to string search
                if (!log.message.toLowerCase().includes(searchPattern.toLowerCase())) {
                    return false
                }
            }
        }

        // Filter by date range
        if (log.timestamp) {
            if (startDate && log.timestamp < startDate) return false
            if (endDate && log.timestamp > endDate) return false
        }

        return true
    })
}

export function exportLogs(logs: LogEntry[], format: 'txt' | 'json' | 'csv'): string {
    switch (format) {
        case 'json':
            return JSON.stringify(logs.map(log => ({
                lineNumber: log.lineNumber,
                timestamp: log.timestamp?.toISOString() || null,
                level: log.level,
                message: log.message,
            })), null, 2)

        case 'csv':
            const headers = 'Line,Timestamp,Level,Message'
            const rows = logs.map(log =>
                `${log.lineNumber},"${log.timestamp?.toISOString() || ''}","${log.level}","${log.message.replace(/"/g, '""')}"`
            )
            return [headers, ...rows].join('\n')

        case 'txt':
        default:
            return logs.map(log => log.raw).join('\n')
    }
}
