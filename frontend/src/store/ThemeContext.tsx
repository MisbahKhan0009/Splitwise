import React, { createContext, useContext, useEffect, useState } from "react";
import type { Theme } from "@/types";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "crystal",
  setTheme: () => {},
});

const DARK_THEMES: Theme[] = ["obsidian", "slate"];
const ALL_THEME_CLASSES: string[] = [
  "theme-obsidian",
  "theme-mist",
  "theme-aurora",
  "theme-slate",
  "theme-arctic",
];

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    return (localStorage.getItem("sw-theme") as Theme) ?? "crystal";
  });

  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem("sw-theme", t);
  };

  useEffect(() => {
    const root = document.documentElement;

    // Remove all theme classes
    ALL_THEME_CLASSES.forEach((c) => root.classList.remove(c));

    // Apply current theme class (crystal = default, no class needed)
    if (theme !== "crystal") {
      root.classList.add(`theme-${theme}`);
    }

    // Sync dark attribute for dark themes
    if (DARK_THEMES.includes(theme)) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
