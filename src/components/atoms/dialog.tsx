"use client";

import { type ComponentProps, useEffect, useRef } from "react";

import { cn } from "@/lib/utils/cn";

type DialogProps = Omit<ComponentProps<"dialog">, "open" | "onClose"> & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /**
   * `alertdialog` : confirmation qui exige une réponse, un clic sur le fond ne la ferme pas.
   * `dialog` : un clic sur le fond (ou `Escape`) la ferme.
   */
  role?: "dialog" | "alertdialog";
};

/**
 * Modal basée sur l'élément natif `<dialog>` : le navigateur gère le piège à focus,
 * le fond inerte, `Escape` et la couche au-dessus de la page. Le scroll de la page
 * est bloqué en CSS (`globals.css`).
 *
 * Donner un nom accessible via `aria-labelledby` (et `aria-describedby`).
 * Le contenu n'est monté que quand la modal est ouverte.
 */
export function Dialog({
  open,
  onOpenChange,
  role = "dialog",
  className,
  children,
  ...props
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    // Le clic sur le fond a déjà son équivalent clavier : Escape, géré par <dialog>.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      role={role}
      data-slot="dialog"
      onClose={() => {
        if (open) onOpenChange(false);
      }}
      onClick={(event) => {
        const isBackdropClick = event.target === event.currentTarget;
        if (isBackdropClick && role === "dialog") onOpenChange(false);
      }}
      className={cn(
        "m-auto w-full max-w-[calc(100%-2rem)] rounded-2xl border bg-popover p-0 text-popover-foreground shadow-lg backdrop:bg-black/30 backdrop:backdrop-blur-xs sm:max-w-md",
        className,
      )}
      {...props}
    >
      {open ? <div className="grid gap-4 p-6">{children}</div> : null}
    </dialog>
  );
}
