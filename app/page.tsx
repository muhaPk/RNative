import Header from '@/components/Header';
import Portfolio from '@/components/Portfolio';
import Description from '@/components/Description';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  return (
    <div className='bg-darkBlue'>
      <Header />
      <Portfolio />
      {/* <Description /> */}
      <ContactForm />
      <Footer />
    </div>
  );
}
