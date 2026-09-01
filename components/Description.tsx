'use client';

import useTranslations from '@/hooks/useTranslations';

const steps = [
  { titleKey: 'analysisTitle', descriptionKey: 'analysisDescription' },
  { titleKey: 'technicalTitle', descriptionKey: 'technicalDescription' },
  { titleKey: 'designTitle', descriptionKey: 'designDescription' },
  { titleKey: 'developmentTitle', descriptionKey: 'developmentDescription' },
  { titleKey: 'testingTitle', descriptionKey: 'testingDescription' },
];

const Description = () => {
  const { t } = useTranslations();

  return (
    <section className='max-w-7xl mx-auto flex flex-row justify-between py-20'>
      {steps.map(({ titleKey, descriptionKey }) => (
        <div key={titleKey} className='flex flex-row'>
          <div className='w-60 h-60 p-4 bg-lightBlue text-white text-2xl font-oswald'>
            <h3 className='text-2xl font-oswald'>{t(titleKey)}</h3>
            <p className='text-base text-white/90 mt-6'>{t(descriptionKey)}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Description;
