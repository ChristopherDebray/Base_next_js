import type { ReactNode } from "react";

import { Text } from "@/components/atoms";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-1">
        <Text as="h1" variant="display">
          {title}
        </Text>
        {description ? <Text tone="muted">{description}</Text> : null}
      </div>
      {actions}
    </header>
  );
}
