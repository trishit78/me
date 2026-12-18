"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "@phosphor-icons/react/dist/ssr";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const dark = ready && resolvedTheme === "dark";
  const label = `Switch to ${dark ? "light" : "dark"} theme`;

  return (
    <button className="icon-button theme-toggle" type="button" disabled={!ready} aria-label={label} title={label} onClick={() => setTheme(dark ? "light" : "dark")}>
      <Moon className="theme-moon" size={19} />
      <Sun className="theme-sun" size={20} />
    </button>
  );
}
