import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

import { fieldStyles } from "./field-styles";

export function Input({
  className,
  type = "text",
  ...props
}: ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(fieldStyles, "h-10", className)}
      {...props}
    />
  );
}
