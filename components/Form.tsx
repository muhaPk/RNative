'use client';

import { useState } from 'react';
import useTranslations from '@/hooks/useTranslations';

const inputClassName =
  'w-full py-4 pl-12 pr-4 border-0 border-b-1 border-lightBlue bg-darkBlue text-white placeholder:text-gray-400 focus:outline-none focus:ring-0 rounded';
const iconClassName = 'pointer-events-none absolute left-4 h-5 w-5 text-lightBlue';

const UserIcon = () => (
  <svg
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth={1.5}
    strokeLinecap='round'
    strokeLinejoin='round'
    className={`${iconClassName} top-1/2 -translate-y-1/2`}
    aria-hidden='true'
  >
    <circle cx='12' cy='8' r='4' />
    <path d='M4 21a8 8 0 0 1 16 0' />
  </svg>
);

const EmailIcon = () => (
  <svg
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth={1.5}
    strokeLinecap='round'
    strokeLinejoin='round'
    className={`${iconClassName} top-1/2 -translate-y-1/2`}
    aria-hidden='true'
  >
    <rect x='3' y='5' width='18' height='14' rx='2' />
    <path d='m3 7 9 6 9-6' />
  </svg>
);

const PhoneIcon = () => (
  <svg
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth={1.5}
    strokeLinecap='round'
    strokeLinejoin='round'
    className={`${iconClassName} top-1/2 -translate-y-1/2`}
    aria-hidden='true'
  >
    <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z' />
  </svg>
);

const MessageIcon = () => (
  <svg
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth={1.5}
    strokeLinecap='round'
    strokeLinejoin='round'
    className={`${iconClassName} top-4`}
    aria-hidden='true'
  >
    <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' />
  </svg>
);

const Form = () => {
  const { t } = useTranslations();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    message: '',
  });

  const [status, setStatus] = useState({
    isSubmitting: false,
    isSuccess: false,
    error: null as string | null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus({ isSubmitting: true, isSuccess: false, error: null });

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.contact,
      message: formData.message,
    };

    try {
      const response = await fetch('https://formsubmit.co/ajax/muha909@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to send message. Please try again later.');
      }

      setFormData({ name: '', email: '', contact: '', message: '' });
      setStatus({ isSubmitting: false, isSuccess: true, error: null });
    } catch (error) {
      setStatus({
        isSubmitting: false,
        isSuccess: false,
        error: error instanceof Error ? error.message : 'Something went wrong',
      });
    }
  };

  return (
    <>
      
      <form onSubmit={handleSubmit} className='flex flex-col w-full'>
        <div className='relative mb-4'>
          <UserIcon />
          <input
            id='name'
            type='text'
            name='name'
            value={formData.name}
            onChange={handleChange}
            placeholder={t('formName')}
            aria-label={t('formName')}
            className={inputClassName}
            required
          />
        </div>

        <div className='relative mb-4'>
          <EmailIcon />
          <input
            id='email'
            type='email'
            name='email'
            value={formData.email}
            onChange={handleChange}
            placeholder={t('formEmail')}
            aria-label={t('formEmail')}
            className={inputClassName}
            required
          />
        </div>

        <div className='relative mb-4'>
          <PhoneIcon />
          <input
            id='contact'
            type='tel'
            name='contact'
            value={formData.contact}
            onChange={handleChange}
            placeholder={t('contactPhone')}
            aria-label={t('contactPhone')}
            className={inputClassName}
            required
          />
        </div>

        <div className='relative mb-4'>
          <MessageIcon />
          <textarea
            id='message'
            name='message'
            value={formData.message}
            onChange={handleChange}
            placeholder={t('formMessage')}
            aria-label={t('formMessage')}
            className={inputClassName}
            rows={4}
            required
          />
        </div>
        <button
          type='submit'
          disabled={status.isSubmitting}
          className='self-start text-active border-active border font-bold py-3 px-8 rounded mt-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer'
        >
          {status.isSubmitting ? t('formSending') ?? 'Sending...' : t('formButton')}
        </button>
        <div className='h-6 mt-3 text-xs'>
          {status.isSuccess && <p className='text-green-400'>{t('formSuccess')}</p>}
          {status.error && <p className='text-red-400'>{status.error}</p>}
        </div>
      </form>
    </>
  );
};

export default Form;