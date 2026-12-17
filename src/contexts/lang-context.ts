import { createContext } from 'react';
import { translations } from '../i18n/translations';
import type { Lang } from '../i18n/translations';

export const LangContext = createContext<{
  lang: Lang;
  t: typeof translations.en;
  toggle: () => void;
}>({
  lang: 'en',
  t: translations.en,
  toggle: () => {},
});
