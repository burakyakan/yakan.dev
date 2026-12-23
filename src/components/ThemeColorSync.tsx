"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";

export function ThemeColorSync() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!resolvedTheme) return;

    const color = resolvedTheme === "dark" ? "#0f0f0f" : "#fcfcfc";

    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((element) => element.remove());

    const meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.content = color;
    document.head.appendChild(meta);
  }, [resolvedTheme]);

  return null;
}