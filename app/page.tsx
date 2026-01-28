import Hero from '@/components/home/hero';
import OurWork from '@/components/home/our_work';
import About from '@/components/home/about';
import Contact from '@/components/contact';
import Payments from '@/components/home/payment_section';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <OurWork />
      <Contact />
      <Payments />
      <Footer/>
    </main>
  );
}
