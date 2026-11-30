import { renderHook } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import messages from "../../../locales/fr";
import { useValidationMessage } from "./use-validation-message";

const wrapper = ({ children }: { children: ReactNode }) => (
  <NextIntlClientProvider locale="fr" messages={messages}>
    {children}
  </NextIntlClientProvider>
);

describe("useValidationMessage", () => {
  it.each([
    ["required", "Ce champ est obligatoire."],
    ["Invalid input", "La valeur saisie est invalide."],
    [undefined, undefined],
  ])("traduit la clé %s", (key, expected) => {
    const { result } = renderHook(() => useValidationMessage(), { wrapper });

    expect(result.current(key)).toBe(expected);
  });
});
