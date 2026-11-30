import Link from "next/link";
import type { ReactNode } from "react";

import { Text } from "@/components/atoms";

interface AppHeaderProps {
  title: string;
  actions?: ReactNode;
}

export function AppHeader({ title, actions }: AppHeaderProps) {
  return (
    <header className="flex h-14 items-center justify-between gap-4 border-b px-4">
      <Link href="/">
        <Text as="span" variant="subheading">
          {title}
        </Text>
      </Link>
      <div className="flex items-center gap-2">{actions}</div>
    </header>
  );
}
