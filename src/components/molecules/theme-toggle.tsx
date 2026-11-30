"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/atoms";
import { applyTheme } from "@/lib/utils/theme";

// La source de vérité est la classe sur <html>, posée avant l'hydratation.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const readIsDark = () => document.documentElement.classList.contains("dark");

export function ThemeToggle() {
  const t = useTranslations("common.theme");
  const isDark = useSyncExternalStore(subscribe, readIsDark, () => false);

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={t("dark")}
      aria-pressed={isDark}
      onClick={() => applyTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </Button>
  );
}
