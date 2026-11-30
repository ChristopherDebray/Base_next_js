import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

import { defaultTimezone, LOCALE_COOKIE, localeSchema } from "./config";

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const locale = localeSchema.parse(cookieStore.get(LOCALE_COOKIE)?.value);

  return {
    locale,
    messages: (await import(`../../locales/${locale}/index`)).default,
    timeZone: defaultTimezone,
  };
});
