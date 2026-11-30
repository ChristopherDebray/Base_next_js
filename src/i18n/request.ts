import { getRequestConfig } from "next-intl/server";

import { defaultLocale, defaultTimezone } from "./config";

export default getRequestConfig(async () => {
  const locale = defaultLocale;

  return {
    locale,
    messages: (await import(`../../locales/${locale}/index`)).default,
    timeZone: defaultTimezone,
  };
});
