import type React from "react";

export function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (!element) return;

  const headerHeight = document.querySelector("header")?.offsetHeight ?? 0;
  const top = element.getBoundingClientRect().top + window.scrollY - headerHeight + 1;

  window.scrollTo({
    top,
    behavior: "smooth",
  });
}

export function handleSectionClick(id: string, pathname?: string) {
  return (e: React.MouseEvent<HTMLElement>) => {
    if (!pathname || pathname === "/") {
      e.preventDefault();
      scrollToSection(id);
    }
  };
}