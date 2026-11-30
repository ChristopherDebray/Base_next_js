import type { ReactNode } from "react";

interface PageTemplateProps {
  header: ReactNode;
  children: ReactNode;
}

/** Squelette de page : zone d'en-tête puis contenu. Aucune donnée, aucun texte. */
export function PageTemplate({ header, children }: PageTemplateProps) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-12">
      {header}
      <section className="flex flex-col gap-4">{children}</section>
    </main>
  );
}
