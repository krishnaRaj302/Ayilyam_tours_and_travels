import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Users, Maximize2, Play } from 'lucide-react';
import { FLEET_VEHICLES, FleetVehicle } from '../data/ayilyamData';
import { getWhatsAppUrl } from '../config/contact';
import { ImageLightbox } from './Modals';
import { UI_COPY, useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface FleetSectionProps {
  onOpenFleetModal: (selectedVehicleId?: string) => void;
}

type FleetFilter = 'all' | 'buses' | 'cars';

export const FleetSection: React.FC<FleetSectionProps> = ({ onOpenFleetModal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const roadBgRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].fleet;
  const [activeFilter, setActiveFilter] = useState<FleetFilter>('all');
  const [zoomState, setZoomState] = useState<{
    vehicle: FleetVehicle;
    mode: 'photos' | 'video';
  } | null>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.fleet-heading-anim',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.fleet-stage-item',
        { y: 48, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.fleet-showcase-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.to(roadBgRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const flagshipBuses = FLEET_VEHICLES.filter((v) => v.scaleTier === 'flagship');
  const supportFleet = FLEET_VEHICLES.filter((v) => v.scaleTier !== 'flagship');

  const filterTabs: { id: FleetFilter; label: string }[] = [
    { id: 'all', label: copy.filterAll },
    { id: 'buses', label: copy.filterBuses },
    { id: 'cars', label: copy.filterCars },
  ];

  const showBuses = activeFilter === 'all' || activeFilter === 'buses';
  const showCars = activeFilter === 'all' || activeFilter === 'cars';

  const renderVehicleStage = (vehicle: FleetVehicle, isFlagship: boolean) => (
    <motion.article
      layout
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
      transition={{ duration: 0.28 }}
      key={vehicle.id}
      className={`fleet-stage-item group relative flex flex-col ${
        isFlagship ? 'lg:col-span-6' : 'md:col-span-4'
      }`}
    >
      {/* Uniform 4:3 showcase frame; click opens fullscreen zoom/video viewer */}
      <div
        onClick={() => setZoomState({ vehicle, mode: 'photos' })}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setZoomState({ vehicle, mode: 'photos' });
          }
        }}
        aria-label={`Zoom ${vehicle.name} gallery`}
        className={`relative aspect-[4/3] w-full overflow-hidden cursor-zoom-in ${
          isFlagship ? 'rounded-t-[2.25rem] rounded-b-xl' : 'rounded-t-3xl rounded-b-lg'
        } bg-[#071D13] shadow-[0_20px_50px_rgba(11,43,28,0.14)]`}
      >
        <img
          src={vehicle.image}
          alt={vehicle.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Centered Hover "View Fullscreen" Pill Badge */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <span className="inline-flex translate-y-2 items-center gap-2 rounded-full border border-[#C6A15B]/55 bg-[#0B2B1C]/88 px-4 py-2 text-[11px] font-manrope font-semibold uppercase tracking-[0.14em] text-[#F8F5EF] opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5 text-[#C6A15B]" />
            <span>{copy.viewFullscreen}</span>
          </span>
        </div>

        {/* Subtle bottom atmospheric scrim */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0B2B1C]/80 via-transparent to-transparent transition-opacity duration-500 group-hover:from-[#0B2B1C]/88" />

        {/* Top-left Kerala vehicle registration tag */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-1 text-[11px] font-manrope font-semibold uppercase tracking-[0.12em] text-[#0B2B1C] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]" />
          <span>{vehicle.regBadge}</span>
        </div>

        {/* Top-right Video Tour + Photo count / Zoom pills */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          {vehicle.video && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomState({ vehicle, mode: 'video' });
              }}
              aria-label={`Watch ${vehicle.name} video tour`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C6A15B] px-3 py-1 text-[10px] font-manrope font-bold uppercase tracking-[0.14em] text-[#0B2B1C] shadow-md transition hover:bg-[#DFC082] cursor-pointer"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>{copy.watchVideo}</span>
            </button>
          )}

          <div className="flex items-center gap-1.5 rounded-full bg-[#0B2B1C]/85 px-3 py-1 text-[10px] font-manrope font-semibold uppercase tracking-[0.14em] text-[#DFC082] backdrop-blur-md transition group-hover:bg-white group-hover:text-[#0B2B1C]">
            <Maximize2 className="h-3 w-3" />
            <span>
              {vehicle.gallery && vehicle.gallery.length > 1
                ? `${vehicle.gallery.length} Photos`
                : 'Zoom'}
            </span>
          </div>
        </div>

        {/* Hover-revealed quick WhatsApp booking pill */}
        <div className="absolute right-4 bottom-4 z-20 translate-y-2 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <a
            href={getWhatsAppUrl(vehicle.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-4 py-2 text-[11px] font-manrope font-bold uppercase tracking-[0.12em] text-[#0B2B1C] shadow-lg transition hover:bg-[#DFC082]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{copy.bookNow}</span>
          </a>
        </div>

        {/* Bottom-left capacity badge inside frame */}
        <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 text-xs font-manrope font-medium text-[#F8F5EF]/95">
          <Users className="h-3.5 w-3.5 text-[#C6A15B]" />
          <span>{vehicle.capacity}</span>
        </div>
      </div>

      {/* Editorial caption directly below vehicle */}
      <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#0B2B1C]/12 pb-4 transition-colors duration-300 group-hover:border-[#C6A15B]">
        <div>
          <p className="text-[11px] font-manrope font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
            {vehicle.category}
          </p>
          <button
            type="button"
            onClick={() => onOpenFleetModal(vehicle.id)}
            className="mt-1 text-left font-serif text-xl sm:text-2xl font-semibold text-[#171A18] transition-colors duration-300 group-hover:text-[#0B2B1C] cursor-pointer"
          >
            {vehicle.name}
          </button>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {vehicle.video && (
            <button
              type="button"
              onClick={() => setZoomState({ vehicle, mode: 'video' })}
              className="inline-flex items-center gap-1 text-xs font-manrope font-semibold uppercase tracking-[0.12em] text-[#0B2B1C] transition-colors hover:text-[#C6A15B] cursor-pointer"
            >
              <Play className="h-3 w-3 fill-current text-[#C6A15B]" />
              <span>Video</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenFleetModal(vehicle.id)}
            className="inline-flex items-center gap-1 text-xs font-manrope font-semibold uppercase tracking-[0.12em] text-[#0B2B1C]/75 transition-colors hover:text-[#0B2B1C] cursor-pointer"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A15B]" />
          </button>
        </div>
      </div>
    </motion.article>
  );

  return (
    <section
      id="fleet"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8F5EF] py-24 sm:py-32"
    >
      {/* Subtle curved Kerala landscape & highway contour parallax background */}
      <div
        ref={roadBgRef}
        className="pointer-events-none absolute inset-x-0 -top-16 bottom-0 opacity-65 road-contour"
        aria-hidden="true"
      >
        <svg
          className="h-full w-full text-[#0B2B1C]/[0.055]"
          viewBox="0 0 1440 800"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-60 540 C 260 430, 520 670, 860 520 C 1140 395, 1320 460, 1500 390"
            stroke="currentColor"
            strokeWidth="42"
            strokeLinecap="round"
          />
          <path
            d="M-60 540 C 260 430, 520 670, 860 520 C 1140 395, 1320 460, 1500 390"
            stroke="#C6A15B"
            strokeOpacity="0.32"
            strokeWidth="2"
            strokeDasharray="16 18"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="fleet-heading-anim inline-block font-script text-3xl text-[#C6A15B]">
              {copy.kicker}
            </span>
            <h2 className="fleet-heading-anim mt-1 font-serif text-3xl font-semibold tracking-tight text-[#0B2B1C] sm:text-4xl lg:text-[3rem] leading-[1.1]">
              {copy.heading}
            </h2>
            <p className="fleet-heading-anim mt-4 font-sans text-base text-[#171A18]/75 sm:text-lg">
              {copy.sub}
            </p>
          </div>

          <div className="fleet-heading-anim">
            <motion.button
              type="button"
              onClick={() => onOpenFleetModal()}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#0B2B1C]/25 bg-white px-6 py-3.5 text-xs font-manrope font-semibold uppercase tracking-[0.14em] text-[#0B2B1C] shadow-sm transition-all hover:border-[#0B2B1C] hover:bg-[#0B2B1C] hover:text-[#F8F5EF] cursor-pointer"
            >
              <span>{copy.viewAll}</span>
              <ArrowUpRight className="h-4 w-4 text-[#C6A15B]" />
            </motion.button>
          </div>
        </div>

        {/* Animated Filter Tabs */}
        <div className="fleet-heading-anim mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter fleet vehicles"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#0B2B1C]/12 bg-white/90 p-1.5 shadow-xs backdrop-blur-sm"
          >
            {filterTabs.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-manrope font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#F8F5EF]' : 'text-[#171A18]/75 hover:text-[#0B2B1C]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fleetFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0B2B1C]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Scale Showcase */}
        <div className="fleet-showcase-grid mt-10 space-y-12">
          <AnimatePresence mode="popLayout">
            {showBuses && (
              <motion.div
                key="fleet-buses-grid"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
              >
                {flagshipBuses.map((bus) => renderVehicleStage(bus, true))}
              </motion.div>
            )}

            {showCars && (
              <motion.div
                key="fleet-cars-grid"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className={`grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 ${
                  activeFilter === 'all' ? 'lg:px-6' : ''
                }`}
              >
                {supportFleet.map((vehicle) => renderVehicleStage(vehicle, false))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Fullscreen Zoom & Video Popup */}
      <ImageLightbox
        open={zoomState !== null}
        photos={
          zoomState
            ? zoomState.vehicle.gallery && zoomState.vehicle.gallery.length > 0
              ? zoomState.vehicle.gallery
              : [zoomState.vehicle.image]
            : []
        }
        video={zoomState?.vehicle.video}
        initialMode={zoomState?.mode ?? 'photos'}
        title={zoomState?.vehicle.name}
        subtitle={
          zoomState
            ? `${zoomState.vehicle.regBadge} • ${zoomState.vehicle.capacity}`
            : undefined
        }
        whatsappMessage={zoomState?.vehicle.whatsappMessage}
        onClose={() => setZoomState(null)}
      />
    </section>
  );
};
