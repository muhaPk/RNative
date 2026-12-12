'use client';

import Image from 'next/image';
import useTranslations from '@/hooks/useTranslations';

const Footer = () => {
  const { t } = useTranslations();

  return (
    <div className='w-full text-white pb-4 mt-16'>

      <div className='max-w-7xl flex flex-row justify-between items-start mx-auto px-4'>

        <div className='flex flex-col justify-end items-start'>
          <h2 className="relative inline-block py-[0.2em] px-[0.25em] text-lightBlue text-7xl sm:text-8xl md:text-9xl lg:text-[11rem] font-extrabold leading-none tracking-tight before:content-[''] before:absolute before:top-0 before:left-0 before:w-[0.5em] before:h-[0.5em] before:border-t-[0.12em] before:border-l-[0.12em] before:border-lightBlue after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-[0.5em] after:h-[0.5em] after:border-b-[0.12em] after:border-r-[0.12em] after:border-lightBlue">
            RNATIVE
          </h2>
        </div>

        <div className='flex flex-col gap-1 border-r-20 border-lightBlue pr-14 mt-16'>

          <h3 className='font-bold text-4xl mb-4 uppercase'>{t('contacts')}</h3>
          <p className='text text-center md:text-left'>078 728 551</p>
          <p className='text-center md:text-left'>
            <a href='mailto:muha909@gmail.com' className='text-white'>
              muha909@gmail.com
            </a>
          </p>
          <p className='text-center md:text-left'>
            <a
              href='https://t.me/@andrey_savciuc'
              target='_blank'
              rel='noopener noreferrer'
              className='text-white'
            >
              @andrey_savciuc
            </a>
          </p>
          
        </div>

      </div>


      <div className='max-w-7xl flex flex-row justify-end items-start mx-auto px-4'>
        <p className='mt-4 text-sm text-gray-400'>© 2024 RNative.com. Все права защищены.</p>
      </div>

    </div>
  );
};

export default Footer;
