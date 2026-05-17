"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { applyTheme, themeStorageKey } from "@/components/theme/theme-provider";
import type { ThemeName } from "@/types/admission";

const themes: { value: ThemeName; label: string }[] = [
  { value: "blue", label: "파랑" },
  { value: "green", label: "초록" },
  { value: "purple", label: "보라" },
  { value: "orange", label: "주황" },
];

export function ThemeSwitcher() {
  const [selectedTheme, setSelectedTheme] = useState<ThemeName>("blue");

  useEffect(() => {
    queueMicrotask(() => {
      const theme = (localStorage.getItem(themeStorageKey) as ThemeName | null) ?? "blue";
      setSelectedTheme(theme);
    });
  }, []);

  return (
    <div className="flex items-center gap-1 rounded-full border bg-white p-1">
      {themes.map((theme) => (
        <Button
          key={theme.value}
          size="sm"
          variant={selectedTheme === theme.value ? "default" : "ghost"}
          onClick={() => {
            setSelectedTheme(theme.value);
            applyTheme(theme.value);
          }}
        >
          {theme.label}
        </Button>
      ))}
    </div>
  );
}
