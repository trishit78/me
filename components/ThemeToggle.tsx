"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon as MoonIcon, Sun as SunIcon } from "@phosphor-icons/react/dist/ssr";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`relative grid size-9 place-items-center rounded-full text-muted transition-colors duration-300 ease-out-soft hover:bg-surface hover:text-foreground ${className}`}
    >
      <SunIcon
        size={18}
        className={`absolute transition-[opacity,transform] duration-500 ease-out-soft ${
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
        }`}
      />
      <MoonIcon
        size={18}
        className={`absolute transition-[opacity,transform] duration-500 ease-out-soft ${
          isDark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
      />
    </button>
  );
}
