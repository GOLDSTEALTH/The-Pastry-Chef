"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeMode = "cream" | "noir";

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

const THEME_EVENT = "safeena-theme-change";

function subscribeToTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    observer.disconnect();
  };
}

function getClientTheme(): ThemeMode {
  return document.documentElement.dataset.theme === "noir" ? "noir" : "cream";
}

function getServerTheme(): ThemeMode {
  return "cream";
}

export function ThemePreviewSwitcher({
  compact = false,
  className = "",
}: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getClientTheme,
    getServerTheme,
  );

  const toggleTheme = () => {
    const next: ThemeMode = theme === "cream" ? "noir" : "cream";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("safeena-theme", next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const isDark = theme === "noir";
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
