"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type ThemePreset = "cyber-emerald" | "psl-green" | "ipl-gold" | "midnight-sapphire" | "crimson-red";

interface ThemeContextType {
  theme: ThemePreset;
  setTheme: (theme: ThemePreset) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "cyber-emerald",
  setTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemePreset>("cyber-emerald");

  useEffect(() => {
    const saved = localStorage.getItem("cricpulse-theme") as ThemePreset;
    if (saved) setThemeState(saved);
  }, []);

  const setTheme = (newTheme: ThemePreset) => {
    setThemeState(newTheme);
    localStorage.setItem("cricpulse-theme", newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={`theme-${theme} min-h-screen transition-colors duration-300`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
