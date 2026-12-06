import { useEffect, useState, type FormEvent } from 'react';
import { X, Check } from 'lucide-react';
import { DESTINATIONS, RESERVATION_EXPERIENCES } from '../data/bagniData';

export interface BookingInitialSelection {
  coastline?: string;
  experience?: string;
}

interface BookingModalProps {
  isOpen: boolean;
  initialSelection: BookingInitialSelection;
  onClose: () => void;
}

interface BookingReceipt {
  reference: string;
  coastline: string;
  experience: string;
  date: string;
  guests: string;
  email: string;
}

export function BookingModal({ isOpen, initialSelection, onClose }: BookingModalProps) {
  const [coastline, setCoastline] = useState(initialSelection.coastline || 'Amalfi Coast');
  const [experience, setExperience] = useState(initialSelection.experience || 'Luxury Sunbeds');
  const [arrivalDate, setArrivalDate] = useState('2026-07-18');
  const [guests, setGuests] = useState('2 Guests');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCoastline(initialSelection.coastline || 'Amalfi Coast');
      setExperience(initialSelection.experience || 'Luxury Sunbeds');
      setEmailError('');
      setReceipt(null);
    }
  }, [isOpen, initialSelection.coastline, initialSelection.experience]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    const randomRef = `BGN-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      reference: randomRef,
      coastline,
      experience,
      date: arrivalDate,
      guests,
      email: trimmedEmail,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D261B]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookingModalLabel"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-[#F5EBDD] border border-[#7A3E26] rounded-[2px] text-[#3D261B] shadow-[0_24px_56px_rgba(61,38,27,0.22)]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#7A3E26]">
          <div>
            <p className="editorial-eyebrow mb-1">Season 2026 Concierge</p>
            <h2 id="bookingModalLabel" className="editorial-heading text-[26px] leading-[32px]">
              Reserve a Sunbed
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation dialog"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center border border-[#7A3E26]/40 rounded-[2px] text-[#7A3E26] hover:bg-[#DFBFA0] hover:text-[#3D261B] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {receipt ? (
            <div className="space-y-5">
              <div className="p-4 bg-[#DFBFA0] border border-[#7A3E26] rounded-[2px] flex items-start gap-3">
                <div className="w-7 h-7 rounded-[2px] bg-[#0C45B0] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <p className="editorial-eyebrow mb-1">Request Confirmed · {receipt.reference}</p>
                  <p className="text-[15px] leading-[22px] text-[#3D261B]">
                    Your coastal reservation request has been noted for the 2026 season. A concierge confirmation has been prepared for {receipt.email}.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-4 py-3 border-y border-[#7A3E26]/30 text-[14px]">
                <div>
                  <dt className="editorial-eyebrow mb-1">Coastline</dt>
                  <dd className="text-[#7A3E26]">{receipt.coastline}</dd>
                </div>
                <div>
                  <dt className="editorial-eyebrow mb-1">Ritual</dt>
                  <dd className="text-[#7A3E26]">{receipt.experience}</dd>
                </div>
                <div>
                  <dt className="editorial-eyebrow mb-1">Arrival Date</dt>
                  <dd className="text-[#7A3E26] tabular-nums">{receipt.date}</dd>
                </div>
                <div>
                  <dt className="editorial-eyebrow mb-1">Party Size</dt>
                  <dd className="text-[#7A3E26]">{receipt.guests}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="flex-1 py-3 px-4 border border-[#7A3E26] rounded-[2px] text-[#3D261B] bg-[#DFBFA0]/40 hover:bg-[#DFBFA0] text-[14px] transition-colors cursor-pointer"
                >
                  Modify Request
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 px-4 btn-bagni-primary cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="coastlineSelect" className="block editorial-eyebrow mb-1.5">
                  Coastline
                </label>
                <select
                  id="coastlineSelect"
                  value={coastline}
                  onChange={(e) => setCoastline(e.target.value)}
                  className="w-full bg-white border border-[#7A3E26] rounded-[2px] px-3 py-2.5 text-[15px] text-[#3D261B] focus:outline-2 focus:outline-[#0C45B0]"
                  required
                >
                  {DESTINATIONS.map((dest) => (
                    <option key={dest.id} value={dest.name}>
                      {dest.name} — {dest.countryEyebrow}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="experienceSelect" className="block editorial-eyebrow mb-1.5">
                  Experience &amp; Ritual
                </label>
                <select
                  id="experienceSelect"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full bg-white border border-[#7A3E26] rounded-[2px] px-3 py-2.5 text-[15px] text-[#3D261B] focus:outline-2 focus:outline-[#0C45B0]"
                  required
                >
                  {RESERVATION_EXPERIENCES.map((exp) => (
                    <option key={exp} value={exp}>
                      {exp}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bookingDate" className="block editorial-eyebrow mb-1.5">
                    Arrival Date
                  </label>
                  <input
                    type="date"
                    id="bookingDate"
                    value={arrivalDate}
                    min="2026-05-01"
                    max="2026-10-31"
                    onChange={(e) => setArrivalDate(e.target.value)}
                    className="w-full bg-white border border-[#7A3E26] rounded-[2px] px-3 py-2.5 text-[15px] text-[#3D261B] tabular-nums focus:outline-2 focus:outline-[#0C45B0]"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="bookingGuests" className="block editorial-eyebrow mb-1.5">
                    Guests
                  </label>
                  <select
                    id="bookingGuests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-white border border-[#7A3E26] rounded-[2px] px-3 py-2.5 text-[15px] text-[#3D261B] focus:outline-2 focus:outline-[#0C45B0]"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="guestEmail" className="block editorial-eyebrow mb-1.5">
                  Guest Email
                </label>
                <input
                  type="email"
                  id="guestEmail"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  placeholder="name@example.com"
                  className="w-full bg-white border border-[#7A3E26] rounded-[2px] px-3 py-2.5 text-[15px] text-[#3D261B] placeholder:text-[#7A3E26]/50 focus:outline-2 focus:outline-[#0C45B0]"
                  required
                />
                {emailError && (
                  <p className="mt-1.5 text-[13px] text-[#7A3E26]" role="alert">
                    {emailError}
                  </p>
                )}
              </div>

              <button type="submit" className="w-full btn-bagni-primary py-3.5 px-6 cursor-pointer mt-2">
                Confirm Sunbed Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
