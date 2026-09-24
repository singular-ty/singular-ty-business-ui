"use client"

import { useState, useEffect } from "react"
import { useTheme } from "@/lib/theme-context"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  return (
    <Button
      size="sm"
      variant="ghost"
      className="h-8 w-8 p-0 text-dark-500 hover:text-dark-600 hover:bg-dark-100/10"
      onClick={toggleTheme}
    >
      {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
