'use client';

import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';

export function useChangeLanguage() {
  const { i18n } = useTranslation();
  const router = useRouter();

  const changeLanguage = (locale: string) => {
    // Set cookie
    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = '; expires=' + date.toUTCString();
    document.cookie = `NEXT_LOCALE=${locale};expires=${expires};path=/`;

    // Change i18n language
    if (i18n && i18n.changeLanguage) {
      i18n.changeLanguage(locale);
    }
    
    router.refresh();
  };

  return { changeLanguage };
}
