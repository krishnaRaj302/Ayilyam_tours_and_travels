import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PackagesSection } from './components/PackagesSection';
import { FleetSection } from './components/FleetSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingBanner } from './components/BookingBanner';
import { TourMapSection } from './components/TourMapSection';
import { Footer } from './components/Footer';
import { FleetModal } from './components/Modals';
import { LanguageProvider } from './context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [fleetModalOpen, setFleetModalOpen] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | undefined>(undefined);
  const [prefillDestination, setPrefillDestination] = useState<{ name: string; ts: number } | null>(
    null
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (!element) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, { offset: -68, duration: 1.1 });
    } else {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenFleetModal = (vehicleId?: string) => {
    setSelectedVehicleId(vehicleId);
    setFleetModalOpen(true);
  };

  const handleSelectPackageDestination = (destinationName: string) => {
    setPrefillDestination({ name: destinationName, ts: Date.now() });
    handleNavigate('booking-banner');
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#FFFFFF] text-[#171A18]">
        <Navbar onNavigate={handleNavigate} />

        <main>
          <HeroSection onExploreTrips={() => handleNavigate('packages')} />
          <PackagesSection onSelectDestination={handleSelectPackageDestination} />
          <FleetSection onOpenFleetModal={handleOpenFleetModal} />
          <WhyChooseSection />
          <BookingBanner externalDestination={prefillDestination} />
          <TestimonialsSection />
          <TourMapSection onSelectDestination={handleSelectPackageDestination} />
        </main>

        <Footer onNavigate={handleNavigate} />

        <FleetModal
          open={fleetModalOpen}
          initialVehicleId={selectedVehicleId}
          onClose={() => setFleetModalOpen(false)}
        />
      </div>
    </LanguageProvider>
  );
}

export default App;
