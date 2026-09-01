import Header from '@/components/Header';
import Portfolio from '@/components/Portfolio';
import Description from '@/components/Description';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className='bg-[#102940]'>
      <Header />
      <Portfolio />
      {/* <Description /> */}
      <Footer />
    </div>
  );
}
