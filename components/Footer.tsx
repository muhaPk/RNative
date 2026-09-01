'use client';

import Image from 'next/image';
import useTranslations from '@/hooks/useTranslations';

const Footer = () => {
  const { t } = useTranslations();

  return (
    <div className='w-full text-white pb-4 mt-16'>
      <div className='max-w-7xl flex flex-row justify-between items-start mx-auto px-4'>
        <div className='flex flex-col justify-end'>
          <p className='mb-4'>Ждем ваших оригинальных идей.</p>
        </div>

        <div className='flex flex-col gap-1'>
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
    </div>
  );
};

export default Footer;
