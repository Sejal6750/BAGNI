import { ArrowRight } from 'lucide-react';
import {
  ABOUT_IMAGE,
  DESTINATIONS,
  HERO_IMAGE,
  SIGNATURE_EXPERIENCES,
  type PageRoute,
} from '../data/bagniData';
import type { BookingInitialSelection } from './BookingModal';
import { BagniImage } from './BagniImage';

interface HomeViewProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenBooking: (selection?: BookingInitialSelection) => void;
}

export function HomeView({ onNavigate, onOpenBooking }: HomeViewProps) {
  const featuredDestinations = DESTINATIONS.filter((d) => d.featuredOnHome);

  const handleHeroExplore = () => {
    const el = document.getElementById('destinations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 2. HERO SECTION */}
      <section id="home" className="py-12 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            {/* Asymmetrical Editorial Copy Column */}
            <div className="lg:col-span-5">
              <p className="editorial-eyebrow mb-3">Coastal Living Collection 2026</p>
              <h1 className="editorial-heading text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.02em] mb-5 text-balance">
                Sunbeds by the Sea
              </h1>
              <p className="text-[17px] leading-[28px] text-[#3D261B] mb-7 text-pretty max-w-[42ch]">
                Discover the art of slow living, beautiful coastlines and unforgettable seaside experiences.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={handleHeroExplore}
                  className="btn-bagni-primary inline-flex items-center gap-2.5 px-7 py-3.5 cursor-pointer"
                >
                  <span>Explore Destinations</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Asymmetrical Large Beach Photography Column */}
            <div className="lg:col-span-7">
              <figure className="bagni-photo-frame m-0">
                <BagniImage
                  src={HERO_IMAGE.url}
                  alt={HERO_IMAGE.alt}
                  aspectClass="aspect-[4/3]"
                  fallbackLabel="Bagni di Tiberio — Capri"
                />
                <figcaption className="flex flex-wrap justify-between items-center gap-2 pt-3 px-1">
                  <span className="editorial-eyebrow">{HERO_IMAGE.captionLeft}</span>
                  <span className="editorial-eyebrow tabular-nums">{HERO_IMAGE.captionRight}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED EXPERIENCES (3-col Desktop / 2-col Tablet / 1-col Mobile) */}
      <section id="experiences" className="section-divider py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 mb-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow mb-2">Curated Seaside Rituals</p>
              <h2 className="editorial-heading text-[30px] sm:text-[42px] lg:text-[52px] leading-[1.12] tracking-[-0.015em] text-balance">
                A World of Coastal Experiences
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3">
              <p className="text-[15px] leading-[24px] text-[#3D261B] lg:text-right">
                Thoughtfully paced days shaped by warm limestone coves, linen-draped loungers, and open-air coastal tables.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('experiences')}
                className="inline-flex items-center gap-1.5 font-body text-[14px] text-[#0C45B0] hover:text-[#3D261B] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>View All Experiences</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SIGNATURE_EXPERIENCES.map((exp) => (
              <article key={exp.id} className="bagni-card">
                <div className="overflow-hidden border-b border-[#7A3E26] bg-[#DFBFA0]">
                  <BagniImage
                    src={exp.imageUrl}
                    alt={exp.imageAlt}
                    className="bagni-card-img"
                    aspectClass="aspect-[4/3]"
                    fallbackLabel={exp.title}
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="editorial-eyebrow mb-2">{exp.eyebrow}</span>
                  <h3 className="font-display text-[22px] font-medium leading-[28px] text-[#7A3E26] mb-2.5">
                    {exp.title}
                  </h3>
                  <p className="text-[15px] leading-[24px] text-[#3D261B] mb-5 flex-1 text-pretty">
                    {exp.homeDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (exp.id === 'luxury-sunbeds') {
                        onOpenBooking({ experience: 'Luxury Sunbeds' });
                      } else {
                        onNavigate('experiences', exp.anchorId);
                      }
                    }}
                    className="inline-flex items-center gap-2 font-body text-[14px] text-[#0C45B0] hover:text-[#3D261B] pt-3 border-t border-[#7A3E26]/25 transition-colors text-left cursor-pointer"
                  >
                    <span>{exp.homeActionLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DESTINATIONS SECTION (4-col Desktop / 2-col Tablet / 1-col Mobile) */}
      <section id="destinations" className="section-divider py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 mb-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow mb-2">Mediterranean Shores</p>
              <h2 className="editorial-heading text-[30px] sm:text-[42px] lg:text-[52px] leading-[1.12] tracking-[-0.015em] text-balance">
                Find Your Perfect Coastline
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3">
              <p className="text-[15px] leading-[24px] text-[#3D261B] lg:text-right">
                Four signature coastal enclaves selected for their morning light, architectural calm, and effortless sea access.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('destinations')}
                className="inline-flex items-center gap-1.5 font-body text-[14px] text-[#0C45B0] hover:text-[#3D261B] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Filter All 8 Coastlines</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.map((dest) => (
              <article key={dest.id} className="bagni-card">
                <div className="overflow-hidden border-b border-[#7A3E26] bg-[#DFBFA0]">
                  <BagniImage
                    src={dest.imageUrl}
                    alt={dest.imageAlt}
                    className="bagni-card-img"
                    aspectClass="aspect-[4/3]"
                    fallbackLabel={dest.name}
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="editorial-eyebrow mb-1">{dest.countryEyebrow}</span>
                  <h3 className="font-display text-[22px] font-medium leading-[28px] text-[#7A3E26] mb-2.5">
                    {dest.name}
                  </h3>
                  <p className="text-[15px] leading-[24px] text-[#3D261B] mb-5 flex-1 text-balance">
                    {dest.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBooking({ coastline: dest.name })}
                    className="inline-flex items-center gap-2 font-body text-[14px] text-[#0C45B0] hover:text-[#3D261B] pt-3 border-t border-[#7A3E26]/25 transition-colors text-left cursor-pointer"
                  >
                    <span>View Coastline</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT SECTION (Asymmetrical Image & Editorial Story Layout) */}
      <section id="about" className="section-divider py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            <div className="lg:col-span-5">
              <figure className="bagni-photo-frame m-0">
                <BagniImage
                  src={ABOUT_IMAGE.url}
                  alt={ABOUT_IMAGE.alt}
                  aspectClass="aspect-[3/4]"
                  fallbackLabel="The Art of Coastal Living"
                />
              </figure>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="editorial-eyebrow mb-3">Our Philosophy</p>
              <h2 className="editorial-heading text-[30px] sm:text-[42px] lg:text-[52px] leading-[1.12] tracking-[-0.015em] mb-5 text-balance">
                The Art of Coastal Living
              </h2>
              <p className="text-[17px] leading-[30px] text-[#3D261B] mb-7 text-pretty">
                BAGNI was founded on a simple conviction: the finest days by the water are measured in sunlight, not hours. Across hand-selected Mediterranean shores, we bring together architectural calm, front-row linen sunbeds, and unhurried seaside dining—inviting you to step away from the rush and inhabit the rhythm of the tide.
              </p>
              <div className="pt-5 section-divider flex flex-wrap gap-8">
                <div>
                  <p className="editorial-eyebrow mb-1">Season</p>
                  <p className="text-[#7A3E26] text-[15px] leading-[24px]">May — October 2026</p>
                </div>
                <div>
                  <p className="editorial-eyebrow mb-1">Coastlines</p>
                  <p className="text-[#7A3E26] text-[15px] leading-[24px]">Italy &amp; The Aegean</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
