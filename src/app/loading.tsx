import { Spinner } from "@/components/atoms";

export default function Loading() {
  return (
    <main className="grid min-h-svh place-items-center">
      <Spinner className="size-8" />
    </main>
  );
}
