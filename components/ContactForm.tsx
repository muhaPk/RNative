'use client';

import useTranslations from "@/hooks/useTranslations";
import Form from "./Form";

const cornerClassName = 'pointer-events-none absolute h-8 w-8 border-lightBlue';

const ContactForm = () => {
    const { t } = useTranslations();
    
  return (
      
      <section id='contact' className='max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between gap-8 bg-darkBlue px-4 py-16'>

        <div className='w-full md:w-6/12 lg:w-5/12 flex justify-center items-center p-4'>


            <h3 className='font-bold text-2xl md:text-5xl mb-8 uppercase'>{t('letsConnect')}</h3>
            
          

        </div>

        <div className='relative w-full md:w-6/12 lg:w-5/12 p-8 md:p-12'>
          <span aria-hidden='true' className={`${cornerClassName} top-0 left-0 border-t-6 border-l-6`} />
          <span aria-hidden='true' className={`${cornerClassName} top-0 right-0 border-t-6 border-r-6`} />
          <span aria-hidden='true' className={`${cornerClassName} bottom-0 left-0 border-b-6 border-l-6`} />
          <span aria-hidden='true' className={`${cornerClassName} bottom-0 right-0 border-b-6 border-r-6`} />

          {/* <h2 className='mb-8 text-3xl font-bold text-white font-oswald'>{t('contactsTitle')}</h2> */}
            
          <Form />

        </div>
      </section>
  )
};

export default ContactForm;