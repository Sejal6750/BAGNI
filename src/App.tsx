import { useEffect, useState } from 'react';
import type { PageRoute } from './data/bagniData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { DestinationsView } from './components/DestinationsView';
import { ExperiencesView } from './components/ExperiencesView';
import { BookingModal, type BookingInitialSelection } from './components/BookingModal';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSelection, setBookingSelection] = useState<BookingInitialSelection>({});

  useEffect(() => {
    if (pendingSectionId) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(pendingSectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setPendingSectionId(null);
      }, 60);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeRoute, pendingSectionId]);

  const handleNavigate = (route: PageRoute, sectionId?: string) => {
    if (route === activeRoute && sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    setActiveRoute(route);
    setPendingSectionId(sectionId || null);
  };

  const handleOpenBooking = (selection?: BookingInitialSelection) => {
    setBookingSelection(selection || {});
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#DFBFA0] text-[#3D261B]">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomeView onNavigate={handleNavigate} onOpenBooking={handleOpenBooking} />
        )}
        {activeRoute === 'destinations' && (
          <DestinationsView onOpenBooking={handleOpenBooking} />
        )}
        {activeRoute === 'experiences' && (
          <ExperiencesView onOpenBooking={handleOpenBooking} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <BookingModal
        isOpen={bookingOpen}
        initialSelection={bookingSelection}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
