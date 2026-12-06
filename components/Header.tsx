'use client';

import { useState } from 'react';
import Image from 'next/image';
import LanguageToggle from '@/components/LanguageToggle';
import useTranslations from '@/hooks/useTranslations';
import Form from '@/components/Form';
import Modal from '@/components/Modal';

const Header = () => {
  const { t } = useTranslations();
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className='relative flex flex-row w-full min-h-260 h-screen bg-lightBlue'>
      <div className='absolute top-4 left-1/2 w-full px-4 max-w-7xl mx-auto transform -translate-x-1/2 flex flex-row justify-between'>
        <div className='flex flex-row justify-start items-center'>
          <Image
            src='/images/logo.png'
            alt='RNative.com logo'
            width={150}
            height={150}
            className='h-24 w-auto'
          />
          <div className='flex flex-col justify-start items-start'>
            <h1 className='lg:text-6xl text-4xl uppercase'>Mobile</h1>
            <p className='uppercase text-2xl'>Development</p>
          </div>
        </div>

        <div className='flex flex-row items-center gap-4'>
          <LanguageToggle />

          <h1>78 728 551</h1>
        </div>
      </div>

      <div className='absolute top-50 left-1/2 transform -translate-x-1/2'>
        <Image
          src='/images/phone.png'
          alt='Phone mockup'
          width={360}
          height={720}
          className='w-[220px] max-w-[60vw] sm:w-[260px] md:w-[320px] lg:w-[360px] h-auto'
          priority
        />
      </div>

      <div className='flex flex-col justify-center items-end w-1/2 h-full bg-dark pr-48'>
        <h1 className='text-right lg:text-7xl md:text-4xl sm:text-2xl text-xl whitespace-pre-line'>
          {(() => {
            const lines = t('description').split('\n');
            return (
              <>
                <span className='text-sky-400'>{lines.slice(0, 2).join('\n')}</span>
                {lines.length > 2 ? '\n' + lines.slice(2).join('\n') : null}
              </>
            );
          })()}
        </h1>
      </div>

      <div className='flex flex-col justify-center items-start w-1/2 h-full bg-darkBlue pl-48'>
        <p className='text-white/80 lg:text-lg text-base max-w-[480px] whitespace-pre-line'>
          {t('businessText')}
        </p>
        <button
          type='button'
          onClick={() => setIsFormOpen(true)}
          className='mt-10 border-1 border-white text-white font-bold py-3 px-8 text-sm rounded cursor-pointer transition-colors hover:bg-white/10'
        >
          {t('discussApp')}
        </button>
      </div>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)}>
        <Form />
      </Modal>
    </div>
  );
};

export default Header;