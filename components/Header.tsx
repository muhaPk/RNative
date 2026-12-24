'use client';

import Image from 'next/image';
import LanguageToggle from '@/components/LanguageToggle';
import useTranslations from '@/hooks/useTranslations';

const Header = () => {
  const { t } = useTranslations();
  const descriptionTitle = (() => {
    const lines = t('description').split('\n');
    return (
      <>
        <span className='text-active'>{lines.slice(0, 2).join('\n')}</span>
        {lines.length > 2 ? '\n' + lines.slice(2).join('\n') : null}
      </>
    );
  })();

  return (
    <div className='relative flex flex-col md:flex-row w-full min-h-screen md:min-h-260 md:h-screen bg-dark md:bg-lightBlue'>
      <div className='absolute top-4 left-1/2 w-full px-4 max-w-7xl mx-auto transform -translate-x-1/2 flex flex-row justify-between z-20'>

        <div className='flex flex-row justify-start items-center'>
          <h2 className="relative inline-block py-[0.2em] px-[0.25em] text-white text-4xl sm:text-5xl md:text-7xl font-extrabold leading-none tracking-tight before:content-[''] before:absolute before:top-0 before:left-0 before:w-[0.5em] before:h-[0.5em] before:border-t-[0.12em] before:border-l-[0.12em] before:border-[#4CC9F0] after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-[0.5em] after:h-[0.5em] after:border-b-[0.12em] after:border-r-[0.12em] after:border-white">
            RNATIVE
          </h2>
        </div>

        <div className='flex flex-row items-center gap-4'>
          <a
            href='tel:+37378728551'
            aria-label='Call 078 728 551'
            className='no-underline text-2xl font-bold text-white font-oswald whitespace-nowrap cursor-pointer transition-colors hover:text-active'
          >
            78 728 551
          </a>
          <LanguageToggle />
        </div>

      </div>

      <div className='relative md:absolute md:top-50 md:left-1/2 md:transform md:-translate-x-1/2 flex flex-col md:flex-row items-center justify-center bg-dark md:bg-transparent pt-28 pb-8 md:pt-0 md:pb-0 overflow-hidden'>
        <h1 className='md:hidden w-sm px-2 text-center text-4xl font-bold leading-none text-white mt-8 mb-6'>
          {descriptionTitle}
        </h1>

        <div className='md:hidden flex justify-center bg-dark pb-10 px-6'>
          <a
            href='#contact'
            className='no-underline border border-active text-active font-bold py-3 px-8 rounded cursor-pointer transition-colors hover:bg-white/10'
          >
            <span className='text-sm'>{t('discussApp')}</span>
          </a>
        </div>

        <Image
          src='/images/phone.png'
          alt='Phone mockup'
          width={360}
          height={720}
          className='relative z-0 w-[220px] max-w-[60vw] sm:w-[260px] md:w-[320px] lg:w-[360px] h-auto md:opacity-100'
          priority
        />

      </div>


      <div className='hidden md:flex flex-col justify-center items-end w-1/2 h-full bg-dark pr-48'>
        <h1 className='text-right lg:text-7xl md:text-4xl sm:text-2xl text-xl whitespace-pre-line'>
          {descriptionTitle}
        </h1>
      </div>

      <div className='hidden md:flex flex-col justify-center items-start w-1/2 h-full bg-darkBlue pl-48'>
        <p className='text-white/80 lg:text-lg text-base max-w-[480px] whitespace-pre-line md:text-sm sm:text-xs'>
          {t('businessText')}
        </p>
        <a
          href='#contact'
          className='mt-10 no-underline border border-active text-active font-bold py-3 px-8 rounded cursor-pointer transition-colors hover:bg-active'
        >
          <span className='text-xs md:text-sm lg:text-lg'>{t('discussApp')}</span>
        </a>
      </div>
    </div>
  );
};

export default Header;