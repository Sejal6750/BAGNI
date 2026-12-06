import { ArrowRight } from 'lucide-react';
import { SEASONAL_ACTIVITIES, SIGNATURE_EXPERIENCES } from '../data/bagniData';
import type { BookingInitialSelection } from './BookingModal';
import { BagniImage } from './BagniImage';

interface ExperiencesViewProps {
  onOpenBooking: (selection?: BookingInitialSelection) => void;
}

export function ExperiencesView({ onOpenBooking }: ExperiencesViewProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* EDITORIAL EXPERIENCES HEADER */}
      <section id="experiences-hero" className="pt-12 pb-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 mb-8">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow mb-2">Curated Seaside Rituals · 2026</p>
              <h1 className="editorial-heading text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.02em] text-balance">
                A World of Coastal Experiences
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[17px] leading-[28px] text-[#3D261B] text-pretty">
                Every BAGNI shore is shaped around unhurried rituals—private coves, front-row linen sunbeds, and open-air dining by the water.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-5 section-divider">
            {SIGNATURE_EXPERIENCES.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => scrollToSection(exp.anchorId)}
                className="bg-[#F5EBDD] border border-[#7A3E26] rounded-[2px] font-body text-[14px] text-[#3D261B] px-4 py-2 hover:bg-[#0C45B0] hover:border-[#0C45B0] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {exp.jumpLabel}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('seaside-activities')}
              className="bg-[#F5EBDD] border border-[#7A3E26] rounded-[2px] font-body text-[14px] text-[#3D261B] px-4 py-2 hover:bg-[#0C45B0] hover:border-[#0C45B0] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              04 · Seaside Activities
            </button>
          </div>
        </div>
      </section>

      {/* SIGNATURE EXPERIENCE FEATURE SECTIONS */}
      {SIGNATURE_EXPERIENCES.map((exp) => (
        <section key={exp.id} id={exp.anchorId} className="section-divider py-14 lg:py-20">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              <div className={`lg:col-span-6 ${exp.reverseLayout ? 'lg:order-2' : ''}`}>
                <figure className="bagni-photo-frame m-0">
                  <BagniImage
                    src={exp.imageUrl}
                    alt={exp.imageAlt}
                    aspectClass="aspect-[4/3]"
                    fallbackLabel={exp.title}
                  />
                </figure>
              </div>

              <div className={`lg:col-span-6 ${exp.reverseLayout ? 'lg:order-1' : ''}`}>
                <p className="editorial-eyebrow mb-2">{exp.eyebrow}</p>
                <h2 className="editorial-heading text-[30px] sm:text-[42px] lg:text-[52px] leading-[1.12] tracking-[-0.015em] mb-4">
                  {exp.title}
                </h2>
                <p className="text-[17px] leading-[28px] text-[#3D261B] mb-6 text-pretty">
                  {exp.detailDescription}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 mb-6 border-y border-[#7A3E26]">
                  {exp.specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="editorial-eyebrow mb-1">{spec.label}</p>
                      <p className="text-[#7A3E26] text-[15px] leading-[24px] tabular-nums">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBooking({ experience: exp.title })}
                  className="btn-bagni-primary inline-flex items-center gap-2.5 px-7 py-3.5 cursor-pointer"
                >
                  <span>{exp.detailActionLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CURATED SEASIDE ACTIVITIES GRID */}
      <section id="seaside-activities" className="section-divider py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 mb-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow mb-2">04 / Seasonal Activities</p>
              <h2 className="editorial-heading text-[30px] sm:text-[42px] lg:text-[52px] leading-[1.12] tracking-[-0.015em]">
                Additional Coastal Rituals
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[24px] text-[#3D261B]">
                Extend your afternoon on the water with private boat charters, shaded cabanas, and sunset aperitivo hours.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEASONAL_ACTIVITIES.map((act) => (
              <article key={act.id} className="bagni-card">
                <div className="overflow-hidden border-b border-[#7A3E26] bg-[#DFBFA0]">
                  <BagniImage
                    src={act.imageUrl}
                    alt={act.imageAlt}
                    className="bagni-card-img"
                    aspectClass="aspect-[4/3]"
                    fallbackLabel={act.title}
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="editorial-eyebrow mb-1.5 tabular-nums">{act.eyebrow}</span>
                  <h3 className="font-display text-[22px] font-medium leading-[28px] text-[#7A3E26] mb-2.5">
                    {act.title}
                  </h3>
                  <p className="text-[15px] leading-[24px] text-[#3D261B] mb-5 flex-1 text-balance">
                    {act.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBooking({ experience: act.title })}
                    className="inline-flex items-center gap-2 font-body text-[14px] text-[#0C45B0] hover:text-[#3D261B] pt-3 border-t border-[#7A3E26]/25 transition-colors text-left cursor-pointer"
                  >
                    <span>{act.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
