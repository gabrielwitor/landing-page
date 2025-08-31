"use client"

import { Button } from "@/components/ui/button"
import { useTheme } from "./theme-provider"
import { LightMode as SunIcon, DarkMode as MoonIcon } from "@mui/icons-material"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="p-2 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <MoonIcon className="w-5 h-5" />
      ) : (
        <SunIcon className="w-5 h-5" />
      )}
    </Button>
  )
}
