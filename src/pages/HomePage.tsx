import { ScrollProgress } from '@/components/ScrollProgress';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { FeaturesStrip } from '@/components/FeaturesStrip';
import { About } from '@/components/About';
import { PopularPackages } from '@/components/PopularPackages';
import { Menu } from '@/components/Menu';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Gallery } from '@/components/Gallery';
import { Events } from '@/components/Events';
import { Testimonials } from '@/components/Testimonials';
import { Reservations } from '@/components/Reservations';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { FloatingElements } from '@/components/FloatingElements';

export default function HomePage() {
  return (
    <div className="bg-white min-h-screen text-gray-900 selection:bg-[#C8102E]/20 selection:text-[#C8102E]">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <FeaturesStrip />
        <About />
        <PopularPackages />
        <Menu />
        <WhyChooseUs />
        <Gallery />
        <Events />
        <Testimonials />
        <Reservations />
        <Contact />
      </main>
      <Footer />
      <FloatingElements />
    </div>
  );
}
