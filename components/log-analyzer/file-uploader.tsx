'use client'

import React from "react"

import { useCallback, useState } from 'react'
import { Upload, FileText, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FileUploaderProps {
  onFileLoad: (content: string, fileName: string) => void
}

export function FileUploader({ onFileLoad }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)

  const handleFile = useCallback((file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      setFileName(file.name)
      onFileLoad(content, file.name)
    }
    reader.readAsText(file)
  }, [onFileLoad])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  const clearFile = useCallback(() => {
    setFileName(null)
    onFileLoad('', '')
  }, [onFileLoad])

  if (fileName) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
        <FileText className="h-5 w-5 text-muted-foreground" />
        <span className="flex-1 truncate font-mono text-sm">{fileName}</span>
        <button
          onClick={clearFile}
          className="rounded p-1 transition-colors hover:bg-muted"
          aria-label="Clear file"
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>
    )
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={cn(
        'relative flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-8 transition-colors',
        isDragging ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground'
      )}
    >
      <Upload className={cn('h-10 w-10', isDragging ? 'text-primary' : 'text-muted-foreground')} />
      <div className="text-center">
        <p className="text-sm text-foreground">
          Drop your log file here, or{' '}
          <label className="cursor-pointer text-primary underline-offset-2 hover:underline">
            browse
            <input
              type="file"
              className="sr-only"
              accept=".log,.txt,.json"
              onChange={handleInputChange}
            />
          </label>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Supports .log, .txt, and .json files
        </p>
      </div>
    </div>
  )
}
