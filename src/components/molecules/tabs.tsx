"use client";

import { type KeyboardEvent, type ReactNode, useId, useState } from "react";

import { Button } from "@/components/atoms";

interface TabDefinition {
  value: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  /** Nom accessible de la liste d'onglets. */
  label: string;
  tabs: TabDefinition[];
  defaultValue?: string;
}

const KEY_TARGETS: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_index, count) => count - 1,
};

export function Tabs({ label, tabs, defaultValue }: TabsProps) {
  const id = useId();
  const [selected, setSelected] = useState(defaultValue ?? tabs[0]?.value);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const targetIndex = KEY_TARGETS[event.key]?.(index, tabs.length);
    const target = tabs[targetIndex ?? -1];
    if (!target) return;
    event.preventDefault();
    setSelected(target.value);
    document.getElementById(`${id}-tab-${target.value}`)?.focus();
  };

  return (
    <div className="grid gap-4">
      <div role="tablist" aria-label={label} className="flex gap-2">
        {tabs.map((tab, index) => {
          const isSelected = tab.value === selected;
          return (
            <Button
              key={tab.value}
              id={`${id}-tab-${tab.value}`}
              type="button"
              role="tab"
              size="sm"
              variant={isSelected ? "secondary" : "ghost"}
              aria-selected={isSelected}
              aria-controls={`${id}-panel-${tab.value}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelected(tab.value)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {tab.label}
            </Button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.value}
          id={`${id}-panel-${tab.value}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${tab.value}`}
          hidden={tab.value !== selected}
        >
          {tab.value === selected ? tab.content : null}
        </div>
      ))}
    </div>
  );
}
