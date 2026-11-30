import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

import { fieldStyles } from "./field-styles";

export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <select
      data-slot="select"
      className={cn(fieldStyles, "h-10", className)}
      {...props}
    />
  );
}
