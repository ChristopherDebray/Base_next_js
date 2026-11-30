"use client";

import { type ReactNode, useEffect, useId, useState } from "react";

interface TooltipProps {
  content: string;
  /** Rend le déclencheur (un élément focalisable) en lui appliquant ces attributs. */
  children: (triggerProps: { "aria-describedby": string }) => ReactNode;
}

/** Placée au-dessus du déclencheur, sans repositionnement aux bords de l'écran. */
export function Tooltip({ content, children }: TooltipProps) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);

  // Sur `document` : Escape doit aussi fermer une info-bulle ouverte au survol.
  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    // Le conteneur ne fait qu'observer survol et focus de son déclencheur.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <span
      className="relative inline-flex"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
    >
      {children({ "aria-describedby": id })}
      {/* Le `pb-2` garde la bulle survolable depuis le déclencheur. */}
      <span
        id={id}
        role="tooltip"
        className="absolute bottom-full left-1/2 z-50 w-max max-w-60 -translate-x-1/2 pb-2"
        // Opacité plutôt que `visibility` : la bulle reste lisible comme description.
        style={{
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
        }}
      >
        <span className="block rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground shadow-md">
          {content}
        </span>
      </span>
    </span>
  );
}
