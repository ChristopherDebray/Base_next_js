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
        // Le curseur est un fond : Firefox ignore `::before` sur un `<input>`.
        "h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full bg-input bg-[radial-gradient(circle,var(--background)_0_9px,transparent_10px)] bg-size-[1.5rem_1.5rem] bg-left bg-no-repeat transition-[background-color,background-position] checked:bg-primary checked:bg-right focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
