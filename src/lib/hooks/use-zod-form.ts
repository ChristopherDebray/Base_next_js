"use client";

import { type FormEvent, useRef, useState } from "react";
import type { z } from "zod";

import { readFormData } from "@/lib/utils/form-data";

type FieldErrors = Partial<Record<string, string>>;

function firstErrorByField(issues: z.core.$ZodIssue[]): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of issues) {
    const field = String(issue.path[0] ?? "");
    errors[field] ??= issue.message;
  }
  return errors;
}

function focusFirstInvalid(form: HTMLFormElement, errors: FieldErrors) {
  const invalid = Array.from(form.elements).find(
    (element) => (element.getAttribute("name") ?? "") in errors,
  );
  if (invalid instanceof HTMLElement) invalid.focus();
}

/**
 * Formulaire non contrôlé validé par zod à la soumission.
 * Les messages du schéma sont des clés de `common.validation`.
 */
export function useZodForm<Data>(
  schema: z.ZodType<Data>,
  onValid: (data: Data) => void | Promise<void>,
) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<unknown>(null);
  // Un état ne serait pas à jour entre deux soumissions rapprochées.
  const inFlight = useRef(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const result = schema.safeParse(readFormData(new FormData(form)));
    if (!result.success) {
      const fieldErrors = firstErrorByField(result.error.issues);
      setErrors(fieldErrors);
      focusFirstInvalid(form, fieldErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);
    inFlight.current = true;
    try {
      await onValid(result.data);
    } catch (error) {
      setSubmitError(error);
    } finally {
      inFlight.current = false;
      setIsSubmitting(false);
    }
  };

  return { errors, isSubmitting, submitError, handleSubmit };
}
