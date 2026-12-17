
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={() =>
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
      }
      className="theme-toggle"
    >
      <Moon size={20} className="block dark:hidden" />
      <Sun size={20} className="hidden dark:block" />
    </button>
  );
}
