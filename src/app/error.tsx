"use client";

import { ErrorState } from "@/components/molecules";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-svh place-items-center">
      <ErrorState onRetry={reset} />
    </main>
  );
}
