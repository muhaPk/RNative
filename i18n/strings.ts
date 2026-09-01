import { header as enHeader } from '@/shared/lang/en/header';
import { header as ruHeader } from '@/shared/lang/ru/header';
import { header as roHeader } from '@/shared/lang/ro/header';
import { description as enDescription } from '@/shared/lang/en/description';
import { description as ruDescription } from '@/shared/lang/ru/description';
import { description as roDescription } from '@/shared/lang/ro/description';
import { form as enForm } from '@/shared/lang/en/form';
import { form as ruForm } from '@/shared/lang/ru/form';
import { form as roForm } from '@/shared/lang/ro/form';
import { portfolio as enPortfolio } from '@/shared/lang/en/portfolio';
import { portfolio as ruPortfolio } from '@/shared/lang/ru/portfolio';
import { portfolio as roPortfolio } from '@/shared/lang/ro/portfolio';

const resources: Record<string, Record<string, unknown>> = {
  en: {
    ...enHeader.en,
    ...enDescription.en,
    ...enForm.en,
    ...enPortfolio.en,
  },
  ru: {
    ...ruHeader.ru,
    ...ruDescription.ru,
    ...ruForm.ru,
    ...ruPortfolio.ru,
  },
  ro: {
    ...roHeader.ro,
    ...roDescription.ro,
    ...roForm.ro,
    ...roPortfolio.ro,
  },
};

export const getTranslation = (language: string, key: string) =>
  resources[language]?.[key] ?? key;

export default resources;
