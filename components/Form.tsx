'use client';

import { useState } from 'react';
import useTranslations from '@/hooks/useTranslations';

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
        <input
          type='text'
          name='name'
          value={formData.name}
          onChange={handleChange}
          placeholder={t('formName')}
          className='w-full mb-4 p-4 border-0 border-b-1 border-lightBlue bg-darkBlue text-white focus:outline-none focus:ring-0 rounded'
          required
        />
        <input
          type='email'
          name='email'
          value={formData.email}
          onChange={handleChange}
          placeholder={t('formEmail')}
          className='w-full mb-4 p-4 border-0 border-b-1 border-lightBlue bg-darkBlue text-white focus:outline-none focus:ring-0 rounded'
          required
        />

        <input
          type='tel'
          name='contact'
          value={formData.contact}
          onChange={handleChange}
          placeholder={t('contactPhone')}
          className='w-full mb-4 p-4 border-0 border-b-1 border-lightBlue bg-darkBlue text-white focus:outline-none focus:ring-0 rounded'
          required
        />

        <textarea
          name='message'
          value={formData.message}
          onChange={handleChange}
          placeholder={t('formMessage')}
          className='w-full mb-4 p-4 border-0 border-b-1 border-lightBlue bg-darkBlue text-white focus:outline-none focus:ring-0 rounded'
          rows={4}
          required
        />
        <button
          type='submit'
          disabled={status.isSubmitting}
          className='w-full md:w-auto text-white border-white border font-bold py-3 px-8 rounded mt-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer'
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