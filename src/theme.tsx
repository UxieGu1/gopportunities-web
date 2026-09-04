import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";

export type ThemeMode = "light" | "dark" | "system";

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  effectiveTheme: "light" | "dark";
}

const ThemeContext = createContext<ThemeContextType | null>(null);
const STORAGE_KEY = "gopportunities-theme";

function readStorage(): ThemeMode {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "light" || v === "dark" || v === "system") return v;
  } catch {}
  return "system";
}

function systemPrefers(): "light" | "dark" {
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function resolve(mode: ThemeMode): "light" | "dark" {
  return mode === "system" ? systemPrefers() : mode;
}

function applyToDom(mode: ThemeMode) {
  const effective = resolve(mode);
  if (effective === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  return effective;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(readStorage);
  const [effectiveTheme, setEffectiveTheme] = useState<"light" | "dark">(() => resolve(readStorage()));

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    try { localStorage.setItem(STORAGE_KEY, mode); } catch {}
    setEffectiveTheme(applyToDom(mode));
  }, []);

  // Apply on first mount
  useEffect(() => {
    setEffectiveTheme(applyToDom(theme));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Track system preference when mode is "system"
  useEffect(() => {
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => setEffectiveTheme(applyToDom("system"));
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, effectiveTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

const DEFAULT_THEME_CTX: ThemeContextType = {
  theme: "system",
  setTheme: () => {},
  effectiveTheme: "light",
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  return ctx ?? DEFAULT_THEME_CTX;
}
