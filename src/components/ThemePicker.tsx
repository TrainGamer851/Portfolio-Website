"use client";

import { useEffect, useState } from "react";

const themes = [
  { value: "blue", label: "Cyber Blue" },
  { value: "green", label: "Matrix Green" },
  { value: "purple", label: "Neon Purple" },
  { value: "red", label: "Crimson Red" },
  { value: "amber", label: "Retro Amber" },
] as const;

type Theme = (typeof themes)[number]["value"];

const isTheme = (value: string | null): value is Theme =>
  themes.some((theme) => theme.value === value);

const ThemePicker = () => {
  const [theme, setTheme] = useState<Theme>("blue");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("player-theme");
      if (isTheme(saved)) {
        setTheme(saved);
        document.documentElement.dataset.theme = saved;
      }
    } catch {
      // Keep the default theme if storage is unavailable.
    }
  }, []);

  const changeTheme = (value: string) => {
    if (!isTheme(value)) return;
    setTheme(value);
    document.documentElement.dataset.theme = value;
    try {
      window.localStorage.setItem("player-theme", value);
    } catch {
      // Theme switching still works for this session.
    }
  };

  return (
    <label className="theme-picker">
      <span>Theme</span>
      <select
        value={theme}
        onChange={(event) => changeTheme(event.target.value)}
        aria-label="Choose site theme"
      >
        {themes.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default ThemePicker;
