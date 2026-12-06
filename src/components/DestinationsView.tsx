import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  DESTINATIONS,
  type ExperienceFilter,
  type RegionFilter,
} from '../data/bagniData';
import type { BookingInitialSelection } from './BookingModal';
import { BagniImage } from './BagniImage';

interface DestinationsViewProps {
  onOpenBooking: (selection?: BookingInitialSelection) => void;
}

const REGION_OPTIONS: { value: RegionFilter; label: string }[] = [
  { value: 'all', label: 'All Coastlines' },
  { value: 'italy', label: 'Italy' },
  { value: 'greece', label: 'Greece' },
  { value: 'spain', label: 'Spain' },
];

export function DestinationsView({ onOpenBooking }: DestinationsViewProps) {
  const [activeRegion, setActiveRegion] = useState<RegionFilter>('all');
  const [activeExperience, setActiveExperience] = useState<ExperienceFilter>('all');

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((dest) => {
      const matchesRegion = activeRegion === 'all' || dest.region === activeRegion;
      const matchesExperience =
        activeExperience === 'all' || dest.experience === activeExperience;
      return matchesRegion && matchesExperience;
    });
  }, [activeRegion, activeExperience]);

  const handleReset = () => {
    setActiveRegion('all');
    setActiveExperience('all');
  };

  const countLabel =
    filteredDestinations.length === 1
      ? '1 Coastline'
      : `${filteredDestinations.length} Coastlines`;

  return (
    <>
      {/* EDITORIAL DIRECTORY HEADER & INTERACTIVE FILTER BAR */}
      <section id="destinations-directory" className="pt-12 pb-8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 mb-10">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow mb-2">Coastal Living Collection 2026</p>
              <h1 className="editorial-heading text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.02em] text-balance">
                Find Your Perfect Coastline
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[17px] leading-[28px] text-[#3D261B] text-pretty">
                Filter our Mediterranean beach clubs by shore or signature seaside ritual to plan your afternoon by the tide.
              </p>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div className="py-5 border-y border-[#7A3E26]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Filter destinations by region"
              >
                {REGION_OPTIONS.map((option) => {
                  const isActive = activeRegion === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setActiveRegion(option.value)}
                      aria-pressed={isActive}
                      className={`px-4 py-2 text-[14px] tracking-[0.03em] rounded-[2px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#0C45B0] border-[#0C45B0] text-white'
                          : 'bg-[#F5EBDD] border-[#7A3E26] text-[#3D261B] hover:bg-[#7A3E26] hover:text-white'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center lg:justify-end gap-3">
                <label htmlFor="experienceFilter" className="editorial-eyebrow">
                  Ritual
                </label>
                <select
                  id="experienceFilter"
                  value={activeExperience}
                  onChange={(e) => setActiveExperience(e.target.value as ExperienceFilter)}
                  aria-label="Filter destinations by experience"
                  className="bg-[#F5EBDD] border border-[#7A3E26] rounded-[2px] text-[#3D261B] font-body text-[14px] px-3.5 py-2 pr-8 focus:outline-2 focus:outline-[#0C45B0] cursor-pointer"
                >
                  <option value="all">All Experiences</option>
                  <option value="coves">Private Coves</option>
                  <option value="sunbeds">Luxury Sunbeds</option>
                  <option value="dining">Coastal Dining</option>
                </select>
                <span className="editorial-eyebrow tabular-nums min-w-[100px] lg:text-right">
                  {countLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESPONSIVE DESTINATIONS GRID (Desktop 4/row, Tablet 2/row, Mobile 1/row) */}
      <section className="pb-16 lg:pb-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredDestinations.map((dest) => (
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
                    <span className="editorial-eyebrow mb-1">
                      {dest.regionLabel} · {dest.experienceLabel}
                    </span>
                    <h2 className="font-display text-[22px] font-medium leading-[28px] text-[#7A3E26] mb-2.5">
                      {dest.name}
                    </h2>
                    <p className="text-[15px] leading-[24px] text-[#3D261B] mb-5 flex-1 text-balance">
                      {dest.description}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking({
                          coastline: dest.name,
                          experience:
                            dest.experience === 'coves'
                              ? 'Beachside Escapes'
                              : dest.experience === 'dining'
                                ? 'Coastal Dining'
                                : 'Luxury Sunbeds',
                        })
                      }
                      className="inline-flex items-center gap-2 font-body text-[14px] text-[#0C45B0] hover:text-[#3D261B] pt-3 border-t border-[#7A3E26]/25 transition-colors text-left cursor-pointer"
                    >
                      <span>Reserve Sunbed</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-14 px-6 my-4 bg-[#F5EBDD] border border-[#7A3E26] rounded-[2px]">
              <p className="editorial-eyebrow mb-2">No Matching Shores</p>
              <h3 className="editorial-heading text-[28px] leading-[34px] mb-5">
                No coastlines match this pairing
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="btn-bagni-primary px-6 py-3 cursor-pointer"
              >
                Show All Coastlines
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
