'use client'

// Using sonner for toast notifications
import { toast as sonnerToast } from 'sonner'

export function useToast() {
  return {
    toast: ({
      title,
      description,
      variant = 'default',
      ...props
    }: {
      title?: string
      description?: string
      variant?: 'default' | 'destructive'
      action?: React.ReactNode
    }) => {
      if (variant === 'destructive') {
        sonnerToast.error(title, {
          description,
          ...props,
        })
      } else {
        sonnerToast(title, {
          description,
          ...props,
        })
      }
    },
    dismiss: () => sonnerToast.dismiss(),
  }
}

export const toast = ({
  title,
  description,
  variant = 'default',
  ...props
}: {
  title?: string
  description?: string
  variant?: 'default' | 'destructive'
  action?: React.ReactNode
}) => {
  if (variant === 'destructive') {
    return sonnerToast.error(title, {
      description,
      ...props,
    })
  }
  return sonnerToast(title, {
    description,
    ...props,
  })
}