import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PracticeAreas } from './components/PracticeAreas';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Preloader } from './components/Preloader';

export function App() {
  const [selectedArea, setSelectedArea] = useState<string>('');

  const handleSelectArea = (areaTitle: string) => {
    setSelectedArea(areaTitle);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#140407] text-[#F7F2EA]">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <PracticeAreas onSelectArea={handleSelectArea} />
        <AboutSection />
        <ProcessSection />
        <FaqSection />
        <ContactSection selectedArea={selectedArea} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
