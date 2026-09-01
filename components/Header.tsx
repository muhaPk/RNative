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
            alt='RNATIVE logo'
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
          
          <button
            type='button'
            onClick={() => setIsFormOpen(true)}
            className='hidden sm:block border-1 border-white text-white font-bold py-2 px-4 text-sm rounded cursor-pointer transition-colors'
          >
            {t('sendRequest')}
          </button>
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

      <div className='flex flex-row justify-end items-start w-1/2 h-full bg-dark'>
        <h1 className='text-right lg:mr-48 md:mr-42 sm:mr-34 mr-29 lg:mt-88 md:mt-94 sm:mt-82 mt-76 lg:text-7xl md:text-4xl sm:text-2xl text-xl whitespace-pre-line'>
          {t('description')}
        </h1>
      </div>

      <div className='flex flex-row justify-start items-start w-1/2 h-full bg-darkBlue' />

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)}>
        <Form />
      </Modal>
    </div>
  );
};

export default Header;