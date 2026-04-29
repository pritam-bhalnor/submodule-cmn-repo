import { useTranslation } from 'react-i18next';

export function useChangeLanguage() {
  const { i18n } = useTranslation();

  const changeLanguage = (locale: string) => {
    // Set cookie for compatibility with next.js if backend expects it
    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = '; expires=' + date.toUTCString();
    document.cookie = `NEXT_LOCALE=${locale};expires=${expires};path=/`;

    // Also set localStorage for purely client-side apps
    localStorage.setItem('i18nextLng', locale);

    // Change i18n language
    if (i18n && i18n.changeLanguage) {
      i18n.changeLanguage(locale);
    }
  };

  return { changeLanguage };
}
