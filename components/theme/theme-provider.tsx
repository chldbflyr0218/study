"use client";

import { useEffect } from "react";
import type { ThemeName } from "@/types/admission";

export const themeStorageKey = "study-theme";

export function applyTheme(theme: ThemeName) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(themeStorageKey, theme);
}

export function ThemeProvider() {
  useEffect(() => {
    const theme = (localStorage.getItem(themeStorageKey) as ThemeName | null) ?? "blue";
    document.documentElement.dataset.theme = theme;
  }, []);

  return null;
}
