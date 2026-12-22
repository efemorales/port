import { BentoSection } from './components/bento/BentoSection';
import { CareerSection } from './components/career/CareerSection';
import { ContactSection } from './components/contact/ContactSection';
import { HeroSection } from './components/hero/HeroSection';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';

export function App() {
  return (
    <div className="min-h-screen bg-[#090A0F] text-[#F1F5F9]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[10px] focus:bg-[#38C6D9] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#090A0F]"
      >
        Ir al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal">
        <HeroSection />
        <BentoSection />
        <CareerSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
