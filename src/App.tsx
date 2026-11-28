import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Advantages } from '@/components/Advantages';
import { Services } from '@/components/Services';
import { Portfolio } from '@/components/Portfolio';
import { BeforeAfter } from '@/components/BeforeAfter';
import { Process } from '@/components/Process';
import { About } from '@/components/About';
import { Reviews } from '@/components/Reviews';
import { FAQ } from '@/components/FAQ';
import { BookingForm } from '@/components/BookingForm';
import { Contacts } from '@/components/Contacts';
import { Footer } from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-svh selection:bg-accent selection:text-white">
      <Header />
      <Hero />
      <Services />
      <Advantages />
      <Portfolio />
      <BeforeAfter beforeImage="" afterImage="" />
      <Process />
      <About />
      <Reviews />
      <FAQ />
      <BookingForm />
      <Contacts />
      <Footer />
    </div>
  );
}
