import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  MessageCircle,
  ArrowUpRight,
  MapPin,
  Sparkles,
  Calendar,
  BusFront,
  Truck,
  Compass,
  CarFront,
  Users,
  ClipboardList,
  User,
  Phone,
  Plus,
  Minus,
  X,
  Check,
  AlertTriangle,
  Copy,
  Download,
} from 'lucide-react';
import { BranchSelectModal } from './BranchSelectModal';
import { LanguageToggle, UI_COPY, useLanguage } from '../context/LanguageContext';
import { downloadItineraryCardPng } from '../utils/exportItineraryCard';

gsap.registerPlugin(ScrollTrigger);

const QUICK_DESTINATIONS = [
  'Ooty',
  'Coorg & Mysore',
  'Wayanad',
  'Munnar',
  'Alleppey Houseboat',
  'Coorg',
  'Goa',
  'Mysore',
  'Kodaikanal',
  'Kochi',
];

interface VehicleOption {
  id: string;
  label: string;
  labelMl: string;
  short: string;
  shortMl: string;
  seatsLabel: string;
  maxSeats: number;
  icon: typeof BusFront;
}

const VEHICLE_OPTIONS: VehicleOption[] = [
  {
    id: 'bus-49',
    label: '49 Seater Tourist Bus',
    labelMl: '49 സീറ്റർ ടൂറിസ്റ്റ് ബസ്',
    short: '49 Seater Bus',
    shortMl: '49 സീറ്റർ ബസ്',
    seatsLabel: 'Max 49 Seats',
    maxSeats: 49,
    icon: BusFront,
  },
  {
    id: 'bus-34',
    label: '34 Seater Tourist Bus',
    labelMl: '34 സീറ്റർ ടൂറിസ്റ്റ് ബസ്',
    short: '34 Seater Bus',
    shortMl: '34 സീറ്റർ ബസ്',
    seatsLabel: 'Max 34 Seats',
    maxSeats: 34,
    icon: BusFront,
  },
  {
    id: 'traveller',
    label: '16–17 Seater Tempo Traveller',
    labelMl: '16–17 സീറ്റർ ടെമ്പോ ട്രാവലർ',
    short: 'Traveller',
    shortMl: 'ട്രാവലർ',
    seatsLabel: 'Max 17 Seats',
    maxSeats: 17,
    icon: Truck,
  },
  {
    id: 'cruiser',
    label: '10–12 Seater Force Cruiser',
    labelMl: '10–12 സീറ്റർ ഫോഴ്സ് ക്രൂയിസർ',
    short: 'Cruiser',
    shortMl: 'ക്രൂയിസർ',
    seatsLabel: 'Max 12 Seats',
    maxSeats: 12,
    icon: CarFront,
  },
  {
    id: 'jeep',
    label: '4x4 Off-Road Jeep',
    labelMl: '4x4 ഓഫ്-റോഡ് ജീപ്പ്',
    short: 'Jeep',
    shortMl: 'ജീപ്പ്',
    seatsLabel: 'Max 6 Seats',
    maxSeats: 6,
    icon: Compass,
  },
];

// Ascending capacity order used to find the smallest comfortable vehicle
const CAPACITY_SORTED_VEHICLES = [...VEHICLE_OPTIONS].sort((a, b) => a.maxSeats - b.maxSeats);

interface BookingBannerProps {
  externalDestination?: { name: string; ts: number } | null;
}

export const BookingBanner: React.FC<BookingBannerProps> = ({ externalDestination }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].builder;

  const [destinations, setDestinations] = useState<string[]>(['Ooty', 'Coorg & Mysore']);
  const [destInput, setDestInput] = useState('');
  const [showDestSuggestions, setShowDestSuggestions] = useState(true);

  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('bus-34');

  const [startDate, setStartDate] = useState('');
  const [durationDays, setDurationDays] = useState<number>(3);

  const [pickupLocation, setPickupLocation] = useState('Balussery, Kerala');
  const [dropoffLocation, setDropoffLocation] = useState('');

  const [passengers, setPassengers] = useState<number>(25);
  const [notes, setNotes] = useState('');

  const [fullName, setFullName] = useState('');
  const [whatsappContact, setWhatsappContact] = useState('');

  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [ticketPulse, setTicketPulse] = useState(false);
  const hasMountedTicketRef = useRef(false);

  useEffect(() => {
    if (!externalDestination?.name) return;
    const clean = externalDestination.name.trim();
    if (!clean) return;
    setDestinations((prev) =>
      prev.some((d) => d.trim().toLowerCase() === clean.toLowerCase()) ? prev : [...prev, clean]
    );
  }, [externalDestination]);

  useEffect(() => {
    if (!hasMountedTicketRef.current) {
      hasMountedTicketRef.current = true;
      return;
    }
    if (prefersReduced) return;
    setTicketPulse(true);
    const t = setTimeout(() => setTicketPulse(false), 450);
    return () => clearTimeout(t);
  }, [
    destinations,
    selectedVehicleId,
    durationDays,
    startDate,
    pickupLocation,
    dropoffLocation,
    passengers,
    fullName,
    prefersReduced,
  ]);

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.planner-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  // Case-insensitive destination add helper (prevents any duplicate)
  const addDestination = (name: string) => {
    const clean = name.trim();
    if (!clean) return false;
    const exists = destinations.some((d) => d.trim().toLowerCase() === clean.toLowerCase());
    if (!exists) {
      setDestinations((prev) => [...prev, clean]);
    }
    return !exists;
  };

  const toggleSuggestion = (name: string) => {
    const clean = name.trim();
    const exists = destinations.some((d) => d.trim().toLowerCase() === clean.toLowerCase());
    if (exists) {
      setDestinations((prev) => prev.filter((d) => d.trim().toLowerCase() !== clean.toLowerCase()));
    } else {
      setDestinations((prev) => [...prev, clean]);
    }
  };

  const handleAddMoreClick = () => {
    const trimmed = destInput.trim();
    if (trimmed) {
      addDestination(trimmed);
      setDestInput('');
    } else {
      setShowDestSuggestions((prev) => !prev);
    }
  };

  const removeDestination = (name: string) => {
    setDestinations((prev) => prev.filter((d) => d !== name));
  };

  const handleDestKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && destInput.trim()) {
      e.preventDefault();
      addDestination(destInput);
      setDestInput('');
    }
  };

  const selectedVehicleObj =
    VEHICLE_OPTIONS.find((v) => v.id === selectedVehicleId) || VEHICLE_OPTIONS[1];

  const recommendedVehicle =
    CAPACITY_SORTED_VEHICLES.find((v) => v.maxSeats >= passengers) || VEHICLE_OPTIONS[0];

  const isUnderCapacity = selectedVehicleObj.maxSeats < passengers;

  const vehicleDisplayLabel =
    lang === 'ml' ? selectedVehicleObj.labelMl : selectedVehicleObj.label;

  const formatSummaryDestinations =
    destinations.length > 0
      ? destinations.join(', ')
      : lang === 'ml'
        ? 'കേരള & സൗത്ത് ഇന്ത്യ ടൂർ'
        : 'Custom Kerala & South India';

  const durationText = `${durationDays} ${durationDays === 1 ? copy.daySingular : copy.dayPlural}`;

  const buildBranchWhatsAppMessage = (branchName: string) => {
    if (lang === 'ml') {
      return [
        `നമസ്കാരം അയിലം ടൂർസ് & ട്രാവൽസ് (${branchName}), ഞങ്ങളുടെ കസ്റ്റം ടൂർ പാക്കേജിനായി നിരക്കുകൾ അറിയാൻ ആഗ്രഹിക്കുന്നു:`,
        `• ലക്ഷ്യസ്ഥാനങ്ങൾ: ${formatSummaryDestinations}`,
        `• വാഹനം: ${vehicleDisplayLabel}`,
        `• ദിവസങ്ങൾ: ${durationText}`,
        startDate ? `• തുടങ്ങുന്ന തീയതി: ${startDate}` : null,
        `• പിക്കപ്പ് സ്ഥലം: ${pickupLocation.trim() || 'ബാലുശ്ശേരി, കോഴിക്കോട്'}`,
        dropoffLocation.trim() ? `• ഡ്രോപ്പ്-ഓഫ് സ്ഥലം: ${dropoffLocation.trim()}` : null,
        `• യാത്രക്കാരുടെ എണ്ണം: ${passengers} പേർ`,
        notes.trim() ? `• കുറിപ്പുകൾ: ${notes.trim()}` : null,
        fullName.trim() ? `• പേര്: ${fullName.trim()}` : null,
        whatsappContact.trim() ? `• വാട്‌സ്ആപ്പ് നമ്പർ: ${whatsappContact.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `Hello Ayilyam Tours & Travels (${branchName}), I would like a Custom Tour Package quote:`,
      `• Destinations: ${formatSummaryDestinations}`,
      `• Vehicle: ${selectedVehicleObj.label}`,
      `• Trip Duration: ${durationText}`,
      startDate ? `• Start Date: ${startDate}` : null,
      `• Pickup Location: ${pickupLocation.trim() || 'Balussery, Kerala'}`,
      dropoffLocation.trim() ? `• Drop-off Location: ${dropoffLocation.trim()}` : null,
      `• Passengers: ${passengers}`,
      notes.trim() ? `• Notes: ${notes.trim()}` : null,
      fullName.trim() ? `• Name: ${fullName.trim()}` : null,
      whatsappContact.trim() ? `• Contact WhatsApp: ${whatsappContact.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyQuote = async () => {
    const plainText = [
      'AYILYAM TOURS & TRAVELS — CUSTOM ITINERARY',
      '-------------------------------------------',
      `${copy.summary.destinations}: ${formatSummaryDestinations}`,
      `${copy.summary.vehicle}: ${vehicleDisplayLabel}`,
      `${copy.summary.duration}: ${durationText}`,
      startDate ? `${copy.summary.startDate}: ${startDate}` : null,
      `${copy.summary.pickup}: ${pickupLocation.trim() || 'Balussery, Kerala'}`,
      dropoffLocation.trim() ? `${copy.summary.dropoff}: ${dropoffLocation.trim()}` : null,
      `${copy.summary.passengers}: ${passengers}`,
      fullName.trim() ? `${copy.summary.customerName}: ${fullName.trim()}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
      '-------------------------------------------',
      'Thiruvambady: +91 75598 28994 | Balussery: +91 99471 21238',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(plainText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = plainText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadCard = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadItineraryCardPng({
        destinations: formatSummaryDestinations,
        vehicle: selectedVehicleObj.label,
        duration: `${durationDays} ${durationDays === 1 ? 'Day' : 'Days'}`,
        startDate: startDate || undefined,
        pickup: pickupLocation.trim() || 'Balussery, Kerala',
        dropoff: dropoffLocation.trim() || undefined,
        passengers,
        customerName: fullName.trim() || undefined,
        notes: notes.trim() || undefined,
      });
    } finally {
      setDownloading(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-[#0B2B1C]/12 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#171A18] placeholder-[#171A18]/40 outline-none transition focus:border-[#0B2B1C] focus:bg-white';

  const stepLabelClass =
    'flex items-center gap-2 text-[11px] font-manrope font-bold uppercase tracking-[0.18em] text-[#0B2B1C]';

  return (
    <section
      id="booking-banner"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF9F5] py-20 sm:py-24"
    >
      {/* Subtle architectural line & warm Kerala gold glow */}
      <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#C6A15B]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#0B2B1C]/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Section Heading + Bilingual Pill Toggle */}
        <div className="planner-reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-script text-3xl text-[#C6A15B]">
              <Sparkles className="h-4 w-4" />
              <span>{copy.script}</span>
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#0B2B1C] sm:text-4xl lg:text-[2.9rem] leading-[1.1]">
              {copy.heading}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <LanguageToggle />
            <p className="max-w-md font-sans text-sm leading-relaxed text-[#171A18]/72 sm:text-base md:text-right">
              {copy.sub}
            </p>
          </div>
        </div>

        {/* Main Asymmetric 2-Column Planner Layout: Light White Form + Emerald Boarding Pass Summary */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT COLUMN: Clean White Architectural Trip Form */}
          <div className="planner-reveal rounded-[2rem] border border-[#0B2B1C]/10 bg-white p-6 shadow-[0_22px_60px_rgba(11,43,28,0.06)] sm:p-8 lg:col-span-7 xl:col-span-8">
            <div className="space-y-8">
              {/* 01. DESTINATIONS */}
              <div>
                <div className={stepLabelClass}>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B2B1C] text-[10px] text-[#C6A15B]">
                    01
                  </span>
                  <span>{copy.step1}</span>
                </div>

                <div className="mt-3 rounded-2xl border border-[#0B2B1C]/12 bg-[#FAF9F5] p-3.5">
                  <div className="flex items-center gap-2.5 border-b border-[#0B2B1C]/10 pb-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                    <input
                      type="text"
                      value={destInput}
                      onChange={(e) => setDestInput(e.target.value)}
                      onKeyDown={handleDestKeyDown}
                      placeholder={copy.destPlaceholder}
                      className="w-full bg-transparent text-sm text-[#171A18] placeholder-[#171A18]/45 outline-none"
                    />
                    {destInput.trim() && (
                      <button
                        type="button"
                        onClick={() => {
                          addDestination(destInput);
                          setDestInput('');
                        }}
                        className="shrink-0 rounded-full bg-[#0B2B1C] px-3.5 py-1 text-[11px] font-manrope font-semibold text-white cursor-pointer"
                      >
                        {copy.addBtn}
                      </button>
                    )}
                  </div>

                  {/* Active Selected Destination Pills + "+ Add More" */}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <AnimatePresence mode="popLayout">
                      {destinations.map((dest) => (
                        <motion.span
                          key={dest}
                          layout
                          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.75 }}
                          transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#0B2B1C] px-3.5 py-1 text-xs font-manrope font-medium text-[#F8F5EF]"
                        >
                          <span>{dest}</span>
                          <button
                            type="button"
                            onClick={() => removeDestination(dest)}
                            aria-label={`Remove ${dest}`}
                            className="rounded-full p-0.5 text-[#DFC082] hover:bg-white/15 cursor-pointer"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </motion.span>
                      ))}
                    </AnimatePresence>

                    <button
                      type="button"
                      onClick={handleAddMoreClick}
                      className="inline-flex items-center gap-1 rounded-full border border-[#0B2B1C]/20 bg-white px-3 py-1 text-xs font-manrope font-semibold text-[#0B2B1C] transition hover:border-[#C6A15B] cursor-pointer"
                    >
                      <Plus className="h-3 w-3 text-[#C6A15B]" />
                      <span>{copy.addMoreBtn}</span>
                    </button>
                  </div>

                  {/* Quick Suggestions (toggles active/remove when already selected; never duplicates) */}
                  <AnimatePresence>
                    {showDestSuggestions && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#0B2B1C]/10 pt-3">
                          {QUICK_DESTINATIONS.map((d) => {
                            const isSelected = destinations.some(
                              (item) => item.trim().toLowerCase() === d.toLowerCase()
                            );
                            return (
                              <button
                                key={d}
                                type="button"
                                onClick={() => toggleSuggestion(d)}
                                aria-pressed={isSelected}
                                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-manrope font-medium transition cursor-pointer ${isSelected
                                  ? 'border-[#0B2B1C] bg-[#0B2B1C]/10 text-[#0B2B1C] font-semibold'
                                  : 'border-[#C6A15B]/45 bg-white text-[#0B2B1C] hover:bg-[#C6A15B] hover:text-[#0B2B1C]'
                                  }`}
                              >
                                {isSelected ? (
                                  <Check className="h-3 w-3 text-[#0B2B1C]" />
                                ) : (
                                  <span>+</span>
                                )}
                                <span>{d}</span>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* 02. CHOOSE YOUR VEHICLE */}
              <div>
                <div className={stepLabelClass}>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B2B1C] text-[10px] text-[#C6A15B]">
                    02
                  </span>
                  <span>{copy.vehicleLabel}</span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {VEHICLE_OPTIONS.map((v) => {
                    const Icon = v.icon;
                    const active = selectedVehicleId === v.id;
                    const isRecommended = recommendedVehicle.id === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVehicleId(v.id)}
                        className={`relative flex flex-col items-center justify-center rounded-2xl border px-2.5 pt-5 pb-3.5 text-center transition-all cursor-pointer ${active
                          ? 'border-[#0B2B1C] bg-[#0B2B1C] text-white shadow-md'
                          : isRecommended
                            ? 'border-[#C6A15B] bg-[#FAF9F5] text-[#171A18] ring-2 ring-[#C6A15B]/25 hover:bg-white'
                            : 'border-[#0B2B1C]/12 bg-[#FAF9F5] text-[#171A18] hover:border-[#C6A15B] hover:bg-white'
                          }`}
                      >
                        {isRecommended && (
                          <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#C6A15B] px-2 py-0.5 text-[9px] font-manrope font-bold uppercase tracking-wider text-[#0B2B1C] shadow-xs">
                            {copy.recommendedFor} {passengers} {copy.paxShort}
                          </span>
                        )}

                        {active && (
                          <span className="absolute top-2.5 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#C6A15B] text-[#0B2B1C]">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                        )}
                        <Icon
                          className={`h-5 w-5 ${active ? 'text-[#DFC082]' : 'text-[#0B2B1C]'}`}
                        />
                        <span className="mt-2 text-xs font-manrope font-semibold leading-tight">
                          {lang === 'ml' ? v.shortMl : v.short}
                        </span>
                        <span
                          className={`mt-0.5 text-[10px] font-manrope ${active ? 'text-[#F8F5EF]/75' : 'text-[#171A18]/55'
                            }`}
                        >
                          {v.seatsLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Capacity Warning Banner with 1-click Switch */}
                <AnimatePresence>
                  {isUnderCapacity && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/60 bg-amber-50 px-4 py-3 text-xs text-amber-950"
                      role="alert"
                    >
                      <div className="flex items-center gap-2.5">
                        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                        <span className="font-medium">
                          {lang === 'ml'
                            ? `${selectedVehicleObj.shortMl} ${copy.capacityWarnPrefix} ${selectedVehicleObj.maxSeats} ${copy.capacityWarnMiddle} ${passengers} ${copy.paxShort})`
                            : `${selectedVehicleObj.label} ${copy.capacityWarnPrefix} ${selectedVehicleObj.maxSeats} ${copy.capacityWarnMiddle} ${passengers}.`}
                        </span>
                      </div>

                      {recommendedVehicle.id !== selectedVehicleObj.id && (
                        <button
                          type="button"
                          onClick={() => setSelectedVehicleId(recommendedVehicle.id)}
                          className="shrink-0 rounded-full bg-[#0B2B1C] px-3.5 py-1.5 text-[11px] font-manrope font-semibold text-[#F8F5EF] transition hover:bg-[#123D29] cursor-pointer"
                        >
                          {copy.switchTo}{' '}
                          {lang === 'ml' ? recommendedVehicle.shortMl : recommendedVehicle.short}
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 03. DATES & PASSENGERS */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <div className={stepLabelClass}>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B2B1C] text-[10px] text-[#C6A15B]">
                      03
                    </span>
                    <span>{copy.step3Date}</span>
                  </div>
                  <div className="relative mt-2.5">
                    <input
                      id="custom-start-date"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-[11px] font-manrope font-bold uppercase tracking-[0.16em] text-[#0B2B1C]">
                    <Calendar className="h-3.5 w-3.5 text-[#C6A15B]" />
                    <span>{copy.step3Duration}</span>
                  </label>
                  <div className="mt-2.5 flex items-center justify-between rounded-xl border border-[#0B2B1C]/12 bg-[#FAF9F5] px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setDurationDays((d) => Math.max(1, d - 1))}
                      aria-label="Decrease duration days"
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#0B2B1C] shadow-2xs transition hover:bg-[#0B2B1C] hover:text-white cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-manrope text-sm font-bold text-[#0B2B1C]">
                      {durationText}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDurationDays((d) => Math.min(30, d + 1))}
                      aria-label="Increase duration days"
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#0B2B1C] shadow-2xs transition hover:bg-[#0B2B1C] hover:text-white cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="passenger-count"
                    className="flex items-center gap-1.5 text-[11px] font-manrope font-bold uppercase tracking-[0.16em] text-[#0B2B1C]"
                  >
                    <Users className="h-3.5 w-3.5 text-[#C6A15B]" />
                    <span>{copy.step3Passengers}</span>
                  </label>
                  <div className="mt-2.5 flex items-center justify-between rounded-xl border border-[#0B2B1C]/12 bg-[#FAF9F5] px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                      aria-label="Decrease passengers"
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#0B2B1C] shadow-2xs transition hover:bg-[#0B2B1C] hover:text-white cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <input
                      id="passenger-count"
                      type="number"
                      min={1}
                      max={200}
                      value={passengers}
                      onChange={(e) =>
                        setPassengers(Math.max(1, parseInt(e.target.value || '1', 10)))
                      }
                      className="w-12 bg-transparent text-center font-manrope text-sm font-bold text-[#0B2B1C] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <button
                      type="button"
                      onClick={() => setPassengers((p) => Math.min(200, p + 1))}
                      aria-label="Increase passengers"
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#0B2B1C] shadow-2xs transition hover:bg-[#0B2B1C] hover:text-white cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 04. PICKUP, DROP-OFF & NOTES */}
              <div>
                <div className={stepLabelClass}>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B2B1C] text-[10px] text-[#C6A15B]">
                    04
                  </span>
                  <span>{copy.step4}</span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pickup-location"
                      className="flex items-center gap-1.5 text-xs font-manrope font-medium text-[#171A18]/75"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
                      <span>{copy.pickupLabel}</span>
                    </label>
                    <input
                      id="pickup-location"
                      type="text"
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      placeholder={copy.pickupPlaceholder}
                      className={`${inputClass} mt-1.5`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dropoff-location"
                      className="flex items-center gap-1.5 text-xs font-manrope font-medium text-[#171A18]/75"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
                      <span>{copy.dropoffLabel}</span>
                    </label>
                    <input
                      id="dropoff-location"
                      type="text"
                      value={dropoffLocation}
                      onChange={(e) => setDropoffLocation(e.target.value)}
                      placeholder={copy.dropoffPlaceholder}
                      className={`${inputClass} mt-1.5`}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="special-notes"
                    className="flex items-center gap-1.5 text-xs font-manrope font-medium text-[#171A18]/75"
                  >
                    <ClipboardList className="h-3.5 w-3.5 text-[#C6A15B]" />
                    <span>{copy.notesLabel}</span>
                  </label>
                  <input
                    id="special-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={copy.notesPlaceholder}
                    className={`${inputClass} mt-1.5`}
                  />
                </div>
              </div>

              {/* 05. YOUR CONTACT INFO */}
              <div>
                <div className={stepLabelClass}>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B2B1C] text-[10px] text-[#C6A15B]">
                    05
                  </span>
                  <span>{copy.step5}</span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="flex items-center gap-1.5 text-xs font-manrope font-medium text-[#171A18]/75"
                    >
                      <User className="h-3.5 w-3.5 text-[#C6A15B]" />
                      <span>{copy.nameLabel}</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={copy.namePlaceholder}
                      className={`${inputClass} mt-1.5`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-whatsapp"
                      className="flex items-center gap-1.5 text-xs font-manrope font-medium text-[#171A18]/75"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#C6A15B]" />
                      <span>{copy.whatsappLabel}</span>
                    </label>
                    <input
                      id="contact-whatsapp"
                      type="tel"
                      value={whatsappContact}
                      onChange={(e) => setWhatsappContact(e.target.value)}
                      placeholder={copy.whatsappPlaceholder}
                      className={`${inputClass} mt-1.5`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Luxury Emerald Boarding-Pass / Travel Dossier Card */}
          <div className="planner-reveal lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -3 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className={`overflow-hidden rounded-[2rem] border bg-gradient-to-b from-[#FBF8F1] to-[#F3ECE0] text-[#171A18] transition-all duration-300 ${ticketPulse
                ? 'border-[#C6A15B] ring-2 ring-[#C6A15B]/75 shadow-[0_28px_80px_rgba(198,161,91,0.32)]'
                : 'border-[#C6A15B]/45 shadow-[0_24px_65px_rgba(23,26,24,0.12)]'
                }`}
            >
              {/* Dual-Coach Scenic Ticket Header (4:3 framing so both buses show cleanly) */}
              <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-[#151715] px-5 pt-4 pb-4">
                <motion.img
                  src="/images/real/bus-duo-sunset.jpg"
                  alt="AYILYAM 34 Seater and 49 Seater luxury coaches side by side"
                  loading="lazy"
                  animate={prefersReduced ? undefined : { scale: [1, 1.045, 1] }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                />
                {/* Top & bottom dark gradients keep both coaches clear while ensuring crisp text readability */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#151715]/75 via-transparent to-[#151715]/92" />

                {/* Top row: Compact AYILYAM Gold Crest + Official Quote Seal */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 rounded-full border border-[#C6A15B]/45 bg-[#151715]/75 pr-3.5 pl-1 py-1 backdrop-blur-md">
                    <motion.div
                      animate={
                        prefersReduced
                          ? undefined
                          : {
                              boxShadow: [
                                '0 0 12px rgba(198,161,91,0.2)',
                                '0 0 22px rgba(198,161,91,0.45)',
                                '0 0 12px rgba(198,161,91,0.2)',
                              ],
                            }
                      }
                      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/85 bg-[#151715] p-0.5"
                    >
                      <img
                        src="/images/logo-mark.png"
                        alt="AYILYAM Tours & Travels Crest"
                        className="h-full w-full rounded-full object-cover"
                      />
                    </motion.div>
                    <div className="leading-none">
                      <span className="block font-serif text-xs font-bold uppercase tracking-[0.18em] text-white">
                        AYILYAM
                      </span>
                      <span className="mt-0.5 block text-[8px] font-manrope font-semibold uppercase tracking-[0.2em] text-[#DFC082]">
                        Tours &amp; Travels
                      </span>
                    </div>
                  </div>

                  <motion.span
                    animate={prefersReduced ? undefined : { opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/50 bg-[#151715]/75 px-3 py-1 text-[9px] font-manrope font-bold uppercase tracking-[0.16em] text-[#DFC082] backdrop-blur-md"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]" />
                    <span>Official Quote</span>
                  </motion.span>
                </div>

                {/* Bottom row: Custom Itinerary Title */}
                <div className="relative z-10 min-w-0">
                  <p className="text-[10px] font-manrope font-semibold uppercase tracking-[0.2em] text-[#DFC082]">
                    {copy.summary.kicker}
                  </p>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-white drop-shadow-sm">
                    {copy.summary.title}
                  </h3>
                </div>
              </div>

              {/* Ticket Perforation Divider */}
              <div className="relative flex items-center px-6 py-2">
                <span className="-ml-9 h-6 w-6 rounded-full border-r border-[#C6A15B]/35 bg-[#FAF9F5]" />
                <div className="mx-2 flex-1 border-t border-dashed border-[#C6A15B]/55" />
                <span className="-mr-9 h-6 w-6 rounded-full border-l border-[#C6A15B]/35 bg-[#FAF9F5]" />
              </div>

              {/* Live Trip Summary (clean wrapping with zero right-edge clipping) */}
              <div className="px-6 pt-2 pb-7">
                <dl className="space-y-2 text-sm">
                  <div className="flex items-start justify-between gap-4 rounded-lg border-b border-[#C6A15B]/20 px-2 -mx-2 py-2 transition-colors hover:bg-white/70">
                    <dt className="shrink-0 text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#8E6F3A]">
                      {copy.summary.destinations}
                    </dt>
                    <motion.dd
                      key={formatSummaryDestinations}
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="min-w-0 break-words text-right font-semibold text-[#171A18]"
                    >
                      {formatSummaryDestinations}
                    </motion.dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 rounded-lg border-b border-[#C6A15B]/20 px-2 -mx-2 py-2 transition-colors hover:bg-white/70">
                    <dt className="shrink-0 text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#8E6F3A]">
                      {copy.summary.vehicle}
                    </dt>
                    <motion.dd
                      key={vehicleDisplayLabel}
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="min-w-0 break-words text-right font-semibold text-[#171A18]"
                    >
                      {vehicleDisplayLabel}
                    </motion.dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 rounded-lg border-b border-[#C6A15B]/20 px-2 -mx-2 py-2 transition-colors hover:bg-white/70">
                    <dt className="shrink-0 text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#8E6F3A]">
                      {copy.summary.duration}
                    </dt>
                    <motion.dd
                      key={durationText}
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="min-w-0 break-words text-right font-semibold text-[#171A18]"
                    >
                      {durationText}
                    </motion.dd>
                  </div>

                  {startDate && (
                    <div className="flex items-start justify-between gap-4 rounded-lg border-b border-[#C6A15B]/20 px-2 -mx-2 py-2 transition-colors hover:bg-white/70">
                      <dt className="shrink-0 text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#8E6F3A]">
                        {copy.summary.startDate}
                      </dt>
                      <motion.dd
                        key={startDate}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="min-w-0 break-words text-right font-semibold text-[#171A18]"
                      >
                        {startDate}
                      </motion.dd>
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-4 rounded-lg border-b border-[#C6A15B]/20 px-2 -mx-2 py-2 transition-colors hover:bg-white/70">
                    <dt className="shrink-0 text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#8E6F3A]">
                      {copy.summary.pickup}
                    </dt>
                    <motion.dd
                      key={pickupLocation.trim() || 'Balussery, Kerala'}
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="min-w-0 break-words text-right font-semibold text-[#171A18]"
                    >
                      {pickupLocation.trim() || 'Balussery, Kerala'}
                    </motion.dd>
                  </div>

                  {dropoffLocation.trim() && (
                    <div className="flex items-start justify-between gap-4 rounded-lg border-b border-[#C6A15B]/20 px-2 -mx-2 py-2 transition-colors hover:bg-white/70">
                      <dt className="shrink-0 text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#8E6F3A]">
                        {copy.summary.dropoff}
                      </dt>
                      <motion.dd
                        key={dropoffLocation.trim()}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="min-w-0 break-words text-right font-semibold text-[#171A18]"
                      >
                        {dropoffLocation.trim()}
                      </motion.dd>
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-4 rounded-lg border-b border-[#C6A15B]/20 px-2 -mx-2 py-2 transition-colors hover:bg-white/70">
                    <dt className="shrink-0 text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#8E6F3A]">
                      {copy.summary.passengers}
                    </dt>
                    <motion.dd
                      key={passengers}
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="min-w-0 break-words text-right font-semibold text-[#171A18]"
                    >
                      {passengers}
                    </motion.dd>
                  </div>

                  {fullName.trim() && (
                    <div className="flex items-start justify-between gap-4 rounded-lg px-2 -mx-2 py-2 transition-colors hover:bg-white/70">
                      <dt className="shrink-0 text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#8E6F3A]">
                        {copy.summary.customerName}
                      </dt>
                      <motion.dd
                        key={fullName.trim()}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="min-w-0 break-words text-right font-semibold text-[#171A18]"
                      >
                        {fullName.trim()}
                      </motion.dd>
                    </div>
                  )}
                </dl>

                {/* Primary CTA: Send Enquiry on WhatsApp */}
                <motion.button
                  type="button"
                  onClick={() => setLocationModalOpen(true)}
                  whileHover={prefersReduced ? undefined : { y: -2, scale: 1.01 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#171A18] px-5 py-4 text-xs font-manrope font-bold uppercase tracking-[0.12em] text-[#FBF8F1] shadow-[0_14px_32px_rgba(23,26,24,0.2)] transition hover:bg-[#292B27] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                  <span>{copy.summary.sendWhatsapp}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C6A15B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>

                {/* Two-Button Action Row: Copy Quote Details & Download Itinerary Card */}
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <motion.button
                    type="button"
                    onClick={handleCopyQuote}
                    whileHover={prefersReduced ? undefined : { y: -1.5 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2.5 text-[10.5px] leading-tight font-manrope font-semibold transition cursor-pointer ${copied
                      ? 'border-[#C6A15B] bg-[#C6A15B]/20 text-[#171A18]'
                      : 'border-[#C6A15B]/45 bg-white text-[#171A18]/85 hover:border-[#C6A15B] hover:bg-[#EFE7D6]/60'
                      }`}
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#8E6F3A]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0 text-[#C6A15B]" />
                    )}
                    <span className="text-center">
                      {copied ? copy.summary.copied : copy.summary.copyQuote}
                    </span>
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={handleDownloadCard}
                    disabled={downloading}
                    whileHover={prefersReduced ? undefined : { y: -1.5 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#C6A15B]/45 bg-white px-2.5 py-2.5 text-[10.5px] leading-tight font-manrope font-semibold text-[#171A18]/85 transition hover:border-[#C6A15B] hover:bg-[#EFE7D6]/60 disabled:opacity-60 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0 text-[#C6A15B]" />
                    <span className="text-center">
                      {downloading ? copy.summary.downloading : copy.summary.downloadCard}
                    </span>
                  </motion.button>
                </div>

                <div className="mt-4 flex flex-col items-center gap-0.5 text-[11px] font-manrope font-medium text-[#171A18]/65">
                  <p>
                    {lang === 'ml' ? 'തിരുവമ്പാടി' : 'Thiruvambady'}: +91 75598 28994
                  </p>
                  <p>
                    {lang === 'ml' ? 'ബാലുശ്ശേരി' : 'Balussery'}: +91 99471 21238
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* BRANCH LOCATION SELECTOR MODAL ON "SEND ENQUIRY ON WHATSAPP" */}
      <BranchSelectModal
        open={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        buildMessage={buildBranchWhatsAppMessage}
      />
    </section>
  );
};
