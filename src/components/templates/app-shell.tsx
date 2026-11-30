import type { ReactNode } from "react";

interface AppShellProps {
  header: ReactNode;
  sidebar?: ReactNode;
  skipLinkLabel: string;
  children: ReactNode;
}

/**
 * Cadre commun à toutes les pages. La balise `<main>` reste à la charge de la page.
 */
export function AppShell({
  header,
  sidebar,
  skipLinkLabel,
  children,
}: AppShellProps) {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        {skipLinkLabel}
      </a>
      {header}
      <div className="flex flex-1 flex-col md:flex-row">
        {sidebar ? (
          <aside className="border-b p-4 md:w-60 md:border-r md:border-b-0">
            {sidebar}
          </aside>
        ) : null}
        <div id="content" tabIndex={-1} className="min-w-0 flex-1">
          {children}
        </div>
      </div>
    </div>
  );
}
