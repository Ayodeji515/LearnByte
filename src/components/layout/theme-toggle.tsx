"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

interface ThemeToggleProps {
  className?: string;
  collapsed?: boolean;
}

export function ThemeToggle({ className = "", collapsed = false }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        aria-label="Toggle theme"
        className={`relative flex items-center justify-center w-11 h-11 rounded-2xl border border-transparent text-text-muted hover:text-text hover:bg-surface-glass transition-colors ${className}`}
      >
        <span className="w-5 h-5" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`group relative flex items-center gap-3 w-full h-11 px-3 rounded-2xl border border-transparent text-text-muted hover:text-text hover:bg-surface-glass transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      <div className="relative flex items-center justify-center w-6 h-6 flex-shrink-0">
        <Sun
          className={`w-5 h-5 transition-transform duration-300 ${
            isDark ? "-rotate-90 scale-0 opacity-0 absolute" : "rotate-0 scale-100 opacity-100 text-amber-500"
          }`}
        />
        <Moon
          className={`w-5 h-5 transition-transform duration-300 ${
            isDark ? "rotate-0 scale-100 opacity-100 text-primary" : "rotate-90 scale-0 opacity-0 absolute"
          }`}
        />
      </div>
      {!collapsed && (
        <span className="text-sm font-medium whitespace-nowrap overflow-hidden transition-opacity duration-200">
          {isDark ? "Light Mode" : "Dark Mode"}
        </span>
      )}
    </button>
  );
}

