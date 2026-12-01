import type { ReactNode } from "react";

import { Card, Text } from "@/components/atoms";

interface ShowcaseSectionProps {
  title: string;
  children: ReactNode;
}

export function ShowcaseSection({ title, children }: ShowcaseSectionProps) {
  return (
    <Card className="grid gap-3">
      <Text as="h2" variant="subheading">
        {title}
      </Text>
      {children}
    </Card>
  );
}
