import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

/** Case à cocher native présentée en interrupteur : formulaire et clavier gratuits. */
export function Switch({
  className,
  ...props
}: Omit<ComponentProps<"input">, "type" | "role">) {
  return (
    // L'état est porté par `checked` : `aria-checked` ferait doublon sur un input natif.

    <input
      data-slot="switch"
      type="checkbox"
      role="switch"
      className={cn(
        "relative h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full bg-input transition-colors before:absolute before:top-0.5 before:left-0.5 before:size-5 before:rounded-full before:bg-background before:shadow before:transition-transform checked:bg-primary checked:before:translate-x-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
