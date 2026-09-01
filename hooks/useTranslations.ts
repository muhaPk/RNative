'use client';

import { useCallback } from 'react';
import resources, { getTranslation } from '@/i18n/strings';
import useLangStore from '@/store/useLangStore';

const useTranslations = () => {
  const language = useLangStore((state) => state.language);

  const t = useCallback((key: string) => getTranslation(language, key) as string, [language]);
  const ta = useCallback((key: string) => getTranslation(language, key) as string[], [language]);

  return { t, ta, language, resources };
};

export default useTranslations;
