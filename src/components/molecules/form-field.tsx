"use client";

import { type ReactNode, useId } from "react";

import { Label, Text } from "@/components/atoms";

interface ControlProps {
  id: string;
  "aria-describedby": string | undefined;
  "aria-invalid": true | undefined;
}

interface FormFieldProps {
  label: string;
  hint?: string;
  /** Message déjà traduit. */
  error?: string;
  /** Rend le contrôle en lui appliquant les attributs d'accessibilité. */
  children: (controlProps: ControlProps) => ReactNode;
}

export function FormField({ label, hint, error, children }: FormFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ");

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children({
        id,
        "aria-describedby": describedBy || undefined,
        "aria-invalid": error ? true : undefined,
      })}
      {hint ? (
        <Text id={hintId} variant="caption">
          {hint}
        </Text>
      ) : null}
      {error ? (
        <Text id={errorId} variant="caption" tone="danger">
          {error}
        </Text>
      ) : null}
    </div>
  );
}
