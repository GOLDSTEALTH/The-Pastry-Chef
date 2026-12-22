"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeMode = "cream" | "noir";

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemePreviewSwitcher({
  compact = false,
  className = "",
}: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode>("cream");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "noir" ? "noir" : "cream";
    setTheme(current);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "cream" ? "noir" : "cream";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("safeena-theme", next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const isDark = mounted ? theme === "noir" : false;
  const label = isDark ? "Cream" : "Noir";
  const ariaLabel = isDark
    ? "Switch to Cream light mode"
    : "Switch to Noir dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`group inline-flex items-center gap-2 border border-current/20 px-3 py-1.5 text-[10px] font-normal uppercase tracking-[0.24em] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] ${className}`}
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5" strokeWidth={1.3} />
      ) : (
        <Moon className="h-3.5 w-3.5" strokeWidth={1.3} />
      )}
      {!compact && <span className="hidden xl:inline">{label}</span>}
    </button>
  );
}
