'use client';

import useTranslations from "@/hooks/useTranslations";
import Form from "./Form";

const ContactForm = () => {
    const { t } = useTranslations();
    
  return (
      
      <section id='contact' className='w-full bg-darkBlue px-4 py-16'>
        <div className='mx-auto w-full max-w-2xl'>

        <h2 className='mb-8 text-3xl font-bold text-white font-oswald'>{t('contactsTitle')}</h2>
          
          <Form />

        </div>
      </section>
  )
};

export default ContactForm;