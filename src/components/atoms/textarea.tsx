import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

import { fieldStyles } from "./field-styles";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldStyles, "min-h-24 py-2", className)}
      {...props}
    />
  );
}
