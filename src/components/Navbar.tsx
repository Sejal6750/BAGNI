import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/bagniData';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenBooking: () => void;
}

export function Navbar({ activeRoute, onNavigate, onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#DFBFA0] border-b border-[#7A3E26]">
      <nav
        className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-8"
        aria-label="Primary Navigation"
      >
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'home')}
          className="font-display font-medium text-[1.75rem] leading-none tracking-[0.14em] text-[#7A3E26] hover:text-[#3D261B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C45B0]"
        >
          BAGNI
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <ul className="hidden lg:flex items-center gap-8 m-0 p-0 list-none">
          <li>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'home')}
              aria-current={activeRoute === 'home' ? 'page' : undefined}
              className={`font-body text-[0.875rem] tracking-[0.04em] py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C45B0] ${
                activeRoute === 'home'
                  ? 'text-[#0C45B0] underline underline-offset-8 decoration-[#0C45B0]'
                  : 'text-[#3D261B] hover:text-[#0C45B0]'
              }`}
            >
              Home
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => handleLinkClick('destinations')}
              aria-current={activeRoute === 'destinations' ? 'page' : undefined}
              className={`font-body text-[0.875rem] tracking-[0.04em] py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C45B0] ${
                activeRoute === 'destinations'
                  ? 'text-[#0C45B0] underline underline-offset-8 decoration-[#0C45B0]'
                  : 'text-[#3D261B] hover:text-[#0C45B0]'
              }`}
            >
              Destinations
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => handleLinkClick('experiences')}
              aria-current={activeRoute === 'experiences' ? 'page' : undefined}
              className={`font-body text-[0.875rem] tracking-[0.04em] py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C45B0] ${
                activeRoute === 'experiences'
                  ? 'text-[#0C45B0] underline underline-offset-8 decoration-[#0C45B0]'
                  : 'text-[#3D261B] hover:text-[#0C45B0]'
              }`}
            >
              Experiences
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'about')}
              className="font-body text-[0.875rem] tracking-[0.04em] py-1.5 text-[#3D261B] hover:text-[#0C45B0] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C45B0]"
            >
              About
            </button>
          </li>
        </ul>

        {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center btn-bagni-primary px-5 py-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C45B0]"
          >
            Book a Sunbed
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[#7A3E26] rounded-[2px] text-[#7A3E26] hover:bg-[#F5EBDD] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#7A3E26] bg-[#F5EBDD] px-4 py-4">
          <ul className="flex flex-col gap-2 m-0 p-0 list-none">
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('home', 'home')}
                className={`w-full text-left font-body text-[0.95rem] py-2.5 px-2 transition-colors cursor-pointer ${
                  activeRoute === 'home' ? 'text-[#0C45B0]' : 'text-[#3D261B]'
                }`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('destinations')}
                className={`w-full text-left font-body text-[0.95rem] py-2.5 px-2 transition-colors cursor-pointer ${
                  activeRoute === 'destinations' ? 'text-[#0C45B0]' : 'text-[#3D261B]'
                }`}
              >
                Destinations
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('experiences')}
                className={`w-full text-left font-body text-[0.95rem] py-2.5 px-2 transition-colors cursor-pointer ${
                  activeRoute === 'experiences' ? 'text-[#0C45B0]' : 'text-[#3D261B]'
                }`}
              >
                Experiences
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('home', 'about')}
                className="w-full text-left font-body text-[0.95rem] py-2.5 px-2 text-[#3D261B] cursor-pointer"
              >
                About
              </button>
            </li>
            <li className="pt-2 sm:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full btn-bagni-primary py-3 px-4 cursor-pointer"
              >
                Book a Sunbed
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
