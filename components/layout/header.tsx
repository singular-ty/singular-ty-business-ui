"use client"

import type React from "react"

import { cn } from "@/lib/utils"
import { Bell, Settings, User } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  title: string
  className?: string
  actions?: React.ReactNode
}

export function Header({ title, className, actions }: HeaderProps) {
  return (
    <div
      className={cn(
        "h-14 flex items-center justify-between px-6 border-b border-dark-300/30 bg-black/60 backdrop-blur-sm relative",
        className,
      )}
    >
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark-300/10 to-transparent" />

      {/* Title */}
      <div className="relative z-10">
        <h1 className="text-lg font-mono font-bold text-dark-700 tracking-widest uppercase">{title}</h1>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-2 relative z-10">
        {actions}
        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 text-dark-500 hover:text-dark-600 hover:bg-dark-100/10"
        >
          <Bell className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 text-dark-500 hover:text-dark-600 hover:bg-dark-100/10"
        >
          <Settings className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 text-dark-500 hover:text-dark-600 hover:bg-dark-100/10"
        >
          <User className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
