import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ElementType } from "react";

import { cn } from "@/lib/utils/cn";

const textVariants = cva("", {
  variants: {
    variant: {
      display: "text-2xl font-semibold text-foreground",
      heading: "text-xl font-semibold text-foreground",
      subheading: "text-sm font-semibold text-foreground",
      body: "text-sm font-normal text-foreground",
      label: "text-sm font-medium text-foreground",
      caption: "text-xs text-muted-foreground",
      eyebrow: "text-xs font-semibold tracking-wide text-foreground",
    },
    tone: {
      default: "",
      muted: "text-muted-foreground",
      success: "text-success",
      danger: "text-destructive",
      warning: "text-warning",
    },
  },
  defaultVariants: {
    variant: "body",
    tone: "default",
  },
});

type TextProps<T extends ElementType = "p"> = Omit<ComponentProps<T>, "as"> &
  VariantProps<typeof textVariants> & {
    /** Élément HTML rendu. Défaut `"p"`. */
    as?: T;
  };

/** Primitif typographique unique : jamais de classes `text-*` directes ailleurs. */
export function Text<T extends ElementType = "p">({
  as,
  variant,
  tone,
  className,
  ...props
}: TextProps<T>) {
  const Component = (as ?? "p") as ElementType;
  return (
    <Component
      data-slot="text"
      className={cn(textVariants({ variant, tone }), className)}
      {...props}
    />
  );
}
