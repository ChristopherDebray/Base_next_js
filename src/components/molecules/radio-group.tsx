"use client";

import { useId } from "react";

import { Label, Radio, Text } from "@/components/atoms";

interface RadioGroupProps {
  legend: string;
  name: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  /** Message déjà traduit. */
  error?: string;
}

export function RadioGroup({
  legend,
  name,
  options,
  defaultValue,
  error,
}: RadioGroupProps) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;

  return (
    <fieldset aria-describedby={errorId} className="grid gap-2">
      <Text as="legend" variant="label" className="mb-2">
        {legend}
      </Text>
      {options.map((option) => (
        <div key={option.value} className="flex items-center gap-2">
          <Radio
            id={`${id}-${option.value}`}
            name={name}
            value={option.value}
            defaultChecked={option.value === defaultValue}
          />
          <Label htmlFor={`${id}-${option.value}`}>{option.label}</Label>
        </div>
      ))}
      {error ? (
        <Text id={errorId} variant="caption" tone="danger">
          {error}
        </Text>
      ) : null}
    </fieldset>
  );
}
