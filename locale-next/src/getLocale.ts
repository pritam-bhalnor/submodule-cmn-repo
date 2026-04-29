'use server';

import { cookies } from 'next/headers';
import { i18nConfig } from './localization/i18nConfig';

export async function getLocale() {
  const cookieStore = await cookies();
  const locale = cookieStore.get('NEXT_LOCALE')?.value;

  if (locale && i18nConfig.locales.includes(locale)) {
    return locale;
  }

  return i18nConfig.defaultLocale;
}
