"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Button, Text } from "@/components/atoms";
import { cn } from "@/lib/utils/cn";

export type ToastTone = "default" | "success" | "danger";

interface ToastInput {
  /** Message déjà traduit. */
  message: string;
  tone?: ToastTone;
}

type ToastEntry = Required<ToastInput> & { id: number };

const AUTO_CLOSE_MS = 5000;

const BORDER_BY_TONE: Record<ToastTone, string> = {
  default: "",
  success: "border-success",
  danger: "border-destructive",
};

const ToastContext = createContext<{
  toast: (input: ToastInput) => void;
} | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast doit être utilisé sous un <ToastProvider>.");
  }
  return context;
}

interface ToastItemProps {
  entry: ToastEntry;
  onClose: (id: number) => void;
}

function ToastItem({ entry, onClose }: ToastItemProps) {
  const t = useTranslations("common.actions");

  // Une erreur reste affichée : l'utilisateur doit avoir le temps de la lire.
  useEffect(() => {
    if (entry.tone === "danger") return;
    const timer = setTimeout(() => onClose(entry.id), AUTO_CLOSE_MS);
    return () => clearTimeout(timer);
  }, [entry.id, entry.tone, onClose]);

  return (
    <li
      className={cn(
        "pointer-events-auto flex items-center gap-3 rounded-xl border bg-popover py-2 pr-2 pl-4 text-popover-foreground shadow-lg",
        BORDER_BY_TONE[entry.tone],
      )}
    >
      <Text
        as="span"
        tone={entry.tone === "default" ? "default" : entry.tone}
        className="flex-1"
      >
        {entry.message}
      </Text>
      <Button
        variant="ghost"
        size="icon"
        aria-label={t("close")}
        onClick={() => onClose(entry.id)}
      >
        <X aria-hidden="true" />
      </Button>
    </li>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const t = useTranslations("common.toasts");
  const [entries, setEntries] = useState<ToastEntry[]>([]);
  const nextId = useRef(0);

  const toast = useCallback(({ message, tone = "default" }: ToastInput) => {
    nextId.current += 1;
    const entry = { id: nextId.current, message, tone };
    setEntries((current) => [...current, entry]);
  }, []);

  const close = useCallback((id: number) => {
    setEntries((current) => current.filter((entry) => entry.id !== id));
  }, []);

  // Valeur stable : un nouveau toast ne re-rend pas les consommateurs.
  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext value={value}>
      {children}
      {/* La région existe en permanence pour que les ajouts soient annoncés. */}
      <section
        aria-label={t("label")}
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-4 z-50 w-[calc(100%-2rem)] max-w-sm"
      >
        <ul className="grid gap-2">
          {entries.map((entry) => (
            <ToastItem key={entry.id} entry={entry} onClose={close} />
          ))}
        </ul>
      </section>
    </ToastContext>
  );
}
