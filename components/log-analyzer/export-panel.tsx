'use client'

import { useState } from 'react'
import type { LogEntry } from '@/lib/log-types'
import { exportLogs } from '@/lib/log-parser'
import { Download, FileText, FileJson, FileSpreadsheet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface ExportPanelProps {
  logs: LogEntry[]
  fileName: string
}

type ExportFormat = 'txt' | 'json' | 'csv'

const formatOptions: { format: ExportFormat; label: string; icon: typeof FileText }[] = [
  { format: 'txt', label: 'Plain Text (.txt)', icon: FileText },
  { format: 'json', label: 'JSON (.json)', icon: FileJson },
  { format: 'csv', label: 'CSV (.csv)', icon: FileSpreadsheet },
]

export function ExportPanel({ logs, fileName }: ExportPanelProps) {
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = (format: ExportFormat) => {
    setIsExporting(true)
    
    try {
      const content = exportLogs(logs, format)
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      
      const baseName = fileName ? fileName.replace(/\.[^/.]+$/, '') : 'logs'
      const link = document.createElement('a')
      link.href = url
      link.download = `${baseName}-filtered.${format}`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" disabled={logs.length === 0 || isExporting}>
          <Download className="mr-2 h-4 w-4" />
          Export {logs.length > 0 && `(${logs.length.toLocaleString()})`}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {formatOptions.map(({ format, label, icon: Icon }) => (
          <DropdownMenuItem key={format} onClick={() => handleExport(format)}>
            <Icon className="mr-2 h-4 w-4" />
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
