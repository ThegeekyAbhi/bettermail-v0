"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/providers/theme-provider"

export function ThemeToggle() {
    const { theme, setTheme } = useTheme()

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()

        console.log("Theme toggle clicked, current theme:", theme);

        if (theme === "light") {
            console.log("Switching to dark");
            setTheme("dark")
        } else if (theme === "dark") {
            console.log("Switching to light");
            setTheme("light")
        } else {
            console.log("Switching from system to dark");
            setTheme("dark")
        }
    }

    return (
        <button
            onClick={handleClick}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
            type="button"
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </button>
    )
}
