import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/cn";

/** Silhouette d'un contenu en cours de chargement ; dimensionner via `className`. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="skeleton"
      className={cn("rounded-md bg-muted motion-safe:animate-pulse", className)}
      {...props}
    />
  );
}
