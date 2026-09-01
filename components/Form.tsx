'use client';

import { useState } from 'react';
import useTranslations from '@/hooks/useTranslations';

type ContactType = 'phone' | 'telegram' | 'whatsapp';

const contactTypes: ContactType[] = ['phone', 'telegram', 'whatsapp'];

const Form = () => {
  const { t } = useTranslations();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactType: 'phone' as ContactType,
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
      [formData.contactType]: formData.contact,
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

      setFormData({ name: '', email: '', contactType: 'phone', contact: '', message: '' });
      setStatus({ isSubmitting: false, isSuccess: true, error: null });
    } catch (error) {
      setStatus({
        isSubmitting: false,
        isSuccess: false,
        error: error instanceof Error ? error.message : 'Something went wrong',
      });
    }
  };

  const contactLabel = (type: ContactType) => {
    switch (type) {
      case 'telegram':
        return t('contactTelegram');
      case 'whatsapp':
        return t('contactWhatsApp');
      default:
        return t('contactPhone');
    }
  };

  return (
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

      <label className='text-sm text-gray-300 mb-2 pl-4'>{t('contactType')}</label>
      <div className='flex flex-wrap gap-2 mb-4 pl-4'>
        {contactTypes.map((type) => (
          <button
            key={type}
            type='button'
            onClick={() => setFormData((prev) => ({ ...prev, contactType: type }))}
            className={`px-4 py-2 rounded text-xs font-medium transition-colors cursor-pointer ${
              formData.contactType === type
                ? 'bg-[#4CC9F0] text-darkBlue'
                : 'border border-white/30 text-white hover:bg-white/10'
            }`}
          >
            {contactLabel(type)}
          </button>
        ))}
      </div>

      <input
        type={formData.contactType === 'phone' ? 'tel' : 'text'}
        name='contact'
        value={formData.contact}
        onChange={handleChange}
        placeholder={contactLabel(formData.contactType)}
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
  );
};

export default Form;