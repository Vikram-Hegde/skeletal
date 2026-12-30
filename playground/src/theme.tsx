import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useState } from "react";

export type Theme = "system" | "light" | "dark";
export type ThemeMode = "light" | "dark";

interface ThemeValue {
  theme: Theme;
  effectiveTheme: ThemeMode;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

function getInitialTheme(): Theme {
  const stored = localStorage.getItem("skeletal:theme") as Theme | null;
  if (stored === "light" || stored === "dark") return stored;
  // `system` (or legacy) means no explicit preference — follow OS
  return "system";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  if (theme === "light" || theme === "dark") {
    root.classList.add(theme);
    localStorage.setItem("skeletal:theme", theme);
  } else {
    localStorage.removeItem("skeletal:theme");
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const systemTheme: ThemeMode = systemDark ? "dark" : "light";
  const effectiveTheme: ThemeMode = theme === "system" ? systemTheme : theme;

  const setTheme = (next: Theme) => {
    setThemeState(next);
  };

  const toggleTheme = () => {
    if (theme === "system") {
      setThemeState(systemTheme === "dark" ? "light" : "dark");
    } else {
      setThemeState("system");
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, effectiveTheme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used within <ThemeProvider>");
  return value;
}
