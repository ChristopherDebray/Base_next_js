import type { ReactNode } from "react";

import { Text } from "@/components/atoms";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-2 px-4 py-8 text-center"
    >
      <Text variant="subheading">{title}</Text>
      {description ? <Text tone="muted">{description}</Text> : null}
      {action}
    </div>
  );
}
