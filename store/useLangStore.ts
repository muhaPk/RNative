'use client';

import { create } from 'zustand';

type Lang = 'ru' | 'en' | 'ro';

interface LangStore {
  language: Lang;
  setLanguage: (lang: Lang) => void;
}

const useLangStore = create<LangStore>((set) => ({
  language: 'ru',
  setLanguage: (lang) => set({ language: lang }),
}));

export default useLangStore;
