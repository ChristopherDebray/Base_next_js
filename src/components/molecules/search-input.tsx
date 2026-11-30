import { SearchIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { Input } from "@/components/atoms";
import { cn } from "@/lib/utils/cn";

type SearchInputProps = Omit<ComponentProps<typeof Input>, "type"> & {
  /** Libellé accessible : obligatoire, le champ n'a pas de label visible. */
  "aria-label": string;
};

export function SearchInput({ className, ...props }: SearchInputProps) {
  return (
    <div className="relative">
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input type="search" className={cn("pl-9", className)} {...props} />
    </div>
  );
}
