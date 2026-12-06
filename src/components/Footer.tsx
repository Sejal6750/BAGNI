import type { PageRoute } from '../data/bagniData';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="section-divider py-12 sm:py-16">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home', 'home')}
              className="editorial-heading text-[28px] leading-[34px] tracking-[0.14em] inline-block mb-3 hover:text-[#3D261B] transition-colors cursor-pointer"
            >
              BAGNI
            </button>
            <p className="text-[#3D261B] text-[15px] leading-[24px] max-w-[44ch]">
              Curated beach clubs, sunbeds by the sea, and slow Mediterranean coastal living.
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="editorial-eyebrow mb-3">Navigation</p>
            <ul className="flex flex-wrap gap-6 m-0 p-0 list-none">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'home')}
                  className="font-body text-[14px] text-[#3D261B] hover:text-[#0C45B0] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('destinations')}
                  className="font-body text-[14px] text-[#3D261B] hover:text-[#0C45B0] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Destinations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('experiences')}
                  className="font-body text-[14px] text-[#3D261B] hover:text-[#0C45B0] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Experiences
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'about')}
                  className="font-body text-[14px] text-[#3D261B] hover:text-[#0C45B0] transition-colors whitespace-nowrap cursor-pointer"
                >
                  About
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 section-divider flex flex-wrap justify-between items-center gap-3">
          <span className="editorial-eyebrow">© 2026 BAGNI Coastal Living</span>
          <span className="editorial-eyebrow">Italy · Greece · Spain · Season May–October</span>
        </div>
      </div>
    </footer>
  );
}
