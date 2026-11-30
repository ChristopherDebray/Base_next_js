import { Suspense } from "react";

import { HomePage } from "@/features/home/home-page";

export default function Page() {
  // useSearchParams (filtres dans l'URL) exige une frontière Suspense.
  return (
    <Suspense>
      <HomePage />
    </Suspense>
  );
}
