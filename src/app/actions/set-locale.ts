"use server";

import { cookies } from "next/headers";
import { z } from "zod";

import { LOCALE_COOKIE, locales } from "@/i18n/config";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

export async function setLocale(locale: string) {
  const validLocale = z.enum(locales).parse(locale);
  const cookieStore = await cookies();
  cookieStore.set(LOCALE_COOKIE, validLocale, {
    path: "/",
    sameSite: "lax",
    maxAge: ONE_YEAR_IN_SECONDS,
  });
}
