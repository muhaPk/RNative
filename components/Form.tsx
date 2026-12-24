'use client';

import { useState } from 'react';
import useTranslations from '@/hooks/useTranslations';

const inputClassName =
  'peer w-full pt-6 pb-2 px-4 border-0 border-b-1 border-lightBlue bg-darkBlue text-white transition-colors duration-200 focus:border-active focus:outline-none focus:ring-0 rounded-none';
const labelClassName =
  'pointer-events-none absolute left-2 top-1.5 max-w-[calc(100%-2rem)] truncate text-xs text-active transition-all duration-200 ease-out peer-[:placeholder-shown:not(:focus)]:top-6 peer-[:placeholder-shown:not(:focus)]:text-base peer-[:placeholder-shown:not(:focus)]:text-gray-400';

type FloatingFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  multiline?: boolean;
  rows?: number;
};

const FloatingField = ({
  id,
  label,
  value,
  onChange,
  type,
  multiline = false,
  rows,
}: FloatingFieldProps) => {
  const sharedProps = {
    id,
    name: id,
    value,
    onChange,
    placeholder: ' ',
    className: inputClassName,
    required: true,
  };

  return (
    <div className='relative mb-4'>
      {multiline ? <textarea {...sharedProps} rows={rows} /> : <input {...sharedProps} type={type} />}
      <label htmlFor={id} className={labelClassName}>
        {label}
      </label>
    </div>
  );
};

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
        <FloatingField
          id='name'
          type='text'
          label={t('formName')}
          value={formData.name}
          onChange={handleChange}
        />

        <FloatingField
          id='email'
          type='email'
          label={t('formEmail')}
          value={formData.email}
          onChange={handleChange}
        />

        <FloatingField
          id='contact'
          type='tel'
          label={t('contactPhone')}
          value={formData.contact}
          onChange={handleChange}
        />

        <FloatingField
          id='message'
          label={t('formMessage')}
          value={formData.message}
          onChange={handleChange}
          multiline
          rows={4}
        />
        <button
          type='submit'
          disabled={status.isSubmitting}
          className='text-active border-active border font-bold py-3 px-8 rounded mt-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer'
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