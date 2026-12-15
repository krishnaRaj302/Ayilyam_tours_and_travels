import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  BusFront,
  Users,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ArrowDown,
  ShieldCheck,
  MapPinned,
} from 'lucide-react';
import { WHATSAPP_MESSAGES } from '../config/contact';
import { UI_COPY, useLanguage } from '../context/LanguageContext';
import { BranchSelectModal } from './BranchSelectModal';

interface HeroSectionProps {
  onExploreTrips: () => void;
}

interface HeroPanelImage {
  src: string;
  alt: string;
  pos: string;
}

interface HeroSlideSet {
  id: string;
  main: HeroPanelImage;
  lowerLeft: HeroPanelImage;
  lowerRight: HeroPanelImage;
}

const HERO_SLIDES: HeroSlideSet[] = [
  {
    id: 'set-1',
    main: {
      src: '/images/real/bus-34-kerala-green.jpeg',
      alt: 'AYILYAM Holidays KL 38 D 8082 coach beside Kerala greenery',
      pos: 'object-[center_28%]',
    },
    lowerLeft: {
      src: '/images/real/traveller.jpeg',
      alt: 'AYILYAM Executive Tempo Traveller KL 36 E 4306',
      pos: 'object-[58%_38%]',
    },
    lowerRight: {
      src: '/images/real/fleet-duo-hills.jpeg',
      alt: 'AYILYAM 49 Seater and 34 Seater luxury coaches on Kerala highway',
      pos: 'object-[52%_42%]',
    },
  },
  {
    id: 'set-2',
    main: {
      src: '/images/real/bus-34-beach.jpeg',
      alt: 'AYILYAM Holidays 34 seater coach parked beside Kerala coastline',
      pos: 'object-[center_28%]',
    },
    lowerLeft: {
      src: '/images/real/cruiser.jpeg',
      alt: 'AYILYAM Force Trax Cruiser KL 53 J 7435',
      pos: 'object-[46%_40%]',
    },
    lowerRight: {
      src: '/images/real/bus-duo-sunset.jpg',
      alt: 'AYILYAM twin flagship coaches at golden hour',
      pos: 'object-[50%_38%]',
    },
  },
  {
    id: 'set-3',
    main: {
      src: '/images/real/bus-millennium-front.jpeg',
      alt: 'AYILYAM Millennium 49 Seater luxury coach KL 16 Q 6663',
      pos: 'object-[center_28%]',
    },
    lowerLeft: {
      src: '/images/real/bus-ayilyam-night.jpeg',
      alt: 'AYILYAM 34 Seater coach ambient night illumination',
      pos: 'object-[center_32%]',
    },
    lowerRight: {
      src: '/images/real/tour-group-adiyogi.jpeg',
      alt: 'AYILYAM tour group at Coimbatore Adiyogi',
      pos: 'object-[center_45%]',
    },
  },
  {
    id: 'set-4',
    main: {
      src: '/images/real/bus-duo-sunset.jpg',
      alt: 'AYILYAM twin flagship coaches at golden hour',
      pos: 'object-[center_28%]',
    },
    lowerLeft: {
      src: '/images/real/bus-34-highway.jpeg',
      alt: 'AYILYAM 34 Seater highway luxury coach',
      pos: 'object-[center_30%]',
    },
    lowerRight: {
      src: '/images/real/tour-group-bus.jpeg',
      alt: 'Happy travelers beside AYILYAM luxury tourist coach',
      pos: 'object-[center_42%]',
    },
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreTrips }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const brushPathRef = useRef<SVGPathElement>(null);
  const counterPillRef = useRef<HTMLDivElement>(null);

  const [slideIdx, setSlideIdx] = useState(0);
  const [travelerCount, setTravelerCount] = useState(0);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const hasCountedRef = useRef(false);
  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].hero;

  // Animated 1000+ Happy Travelers counter (0 -> 1000 over 1.8s ease-out)
  useEffect(() => {
    if (prefersReduced) {
      setTravelerCount(1000);
      hasCountedRef.current = true;
      return;
    }

    const startCount = () => {
      if (hasCountedRef.current) return;
      hasCountedRef.current = true;
      const duration = 1800;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setTravelerCount(Math.round(eased * 1000));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    };

    const el = counterPillRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      startCount();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced]);

  // Auto-advance bus showcase slides
  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  // Staggered mount entrance + gold stroke draw
  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-stagger-item',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
        0.05
      );

      if (brushPathRef.current) {
        const len = brushPathRef.current.getTotalLength();
        gsap.set(brushPathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(
          brushPathRef.current,
          { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' },
          0.38
        );
      }

      tl.fromTo(
        '.hero-float-pill',
        { y: 16, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.1, ease: 'back.out(1.3)' },
        0.35
      );

      gsap.to('.hero-left-orb', {
        y: -14,
        x: 8,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-left-palm', {
        rotation: 2.5,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        transformOrigin: 'left top',
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const activeSlide = HERO_SLIDES[slideIdx];

  const renderAnimatedSlide = (panel: HeroPanelImage, slotPrefix: string) => (
    <AnimatePresence mode="wait">
      <motion.img
        key={`${slotPrefix}-${activeSlide.id}`}
        src={panel.src}
        alt={panel.alt}
        initial={{ opacity: prefersReduced ? 1 : 0.25 }}
        animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: [1, 1.045, 1] }}
        exit={{ opacity: prefersReduced ? 1 : 0.2 }}
        transition={{
          opacity: { duration: 0.5, ease: 'easeInOut' },
          scale: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
        }}
        className={`object-cover w-full h-full ${panel.pos}`}
      />
    </AnimatePresence>
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="w-full relative overflow-hidden mt-[72px] sm:mt-[76px] min-h-[calc(100vh-76px)] lg:min-h-[700px] xl:min-h-[760px] flex flex-col lg:flex-row lg:items-center bg-[#F6F4EE]"
    >
      {/* LEFT-SIDE ORGANIC WARM CREAM DESIGN & SUBTLE ANIMATED ROUTE CONTOURS */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hero-left-orb absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#EFE7D6]/85 blur-3xl" />
        <div className="hero-left-orb absolute bottom-8 left-12 h-56 w-56 rounded-full bg-[#C5A869]/12 blur-3xl" />

        {/* Gently swaying Kerala palm silhouette at top-left */}
        <svg
          className="hero-left-palm absolute top-6 -left-6 h-52 w-48 text-[#0B2B1C]/[0.055]"
          viewBox="0 0 200 240"
          fill="none"
        >
          <path
            d="M10 10 C 60 35, 105 70, 150 135 M10 10 C 35 65, 60 115, 90 175 M10 10 C 75 20, 125 35, 175 65 M10 10 C 15 80, 25 140, 45 195"
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>

        {/* Animated Kerala highway & topographic contour curves at bottom-left */}
        <svg
          className="absolute bottom-0 left-0 h-64 w-96 text-[#C5A869]/30"
          viewBox="0 0 380 240"
          fill="none"
        >
          <motion.path
            d="M-20 90 C 65 72, 118 142, 225 152 C 295 158, 332 205, 370 236"
            stroke="currentColor"
            strokeWidth="1.2"
            initial={prefersReduced ? undefined : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: 'easeOut', delay: 0.4 }}
          />
          <motion.path
            d="M-20 124 C 58 108, 110 170, 205 178 C 272 184, 305 218, 336 240"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 6"
            initial={prefersReduced ? undefined : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ duration: 2.1, ease: 'easeOut', delay: 0.6 }}
          />
          <motion.path
            d="M-20 158 C 48 144, 98 194, 182 202 C 238 208, 268 228, 295 244"
            stroke="currentColor"
            strokeWidth="0.9"
            initial={prefersReduced ? undefined : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 2.3, ease: 'easeOut', delay: 0.8 }}
          />
        </svg>
      </div>

      {/* LEFT CONTENT COLUMN */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-0">
        <div className="lg:max-w-[395px] xl:max-w-[445px]">
          <div className="hero-stagger-item inline-flex items-center gap-2 rounded-full border border-[#C5A869]/45 bg-white/80 px-3.5 py-1.5 text-[10.5px] font-manrope font-semibold uppercase tracking-[0.22em] text-[#8E6F3A] shadow-2xs backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5A869] opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5A869]" />
            </span>
            <span>{copy.eyebrow}</span>
          </div>

          <h1
            className={`hero-stagger-item mt-3 font-editorial font-semibold leading-[1.03] tracking-[-0.02em] text-[#171A18] ${
              lang === 'ml'
                ? 'text-[2.15rem] sm:text-[2.65rem] lg:text-[2.95rem]'
                : 'text-[2.85rem] sm:text-[3.6rem] lg:text-[4.15rem]'
            }`}
          >
            <span className="block">{copy.line1}</span>
            <span className="block">{copy.line2}</span>
            <span className="mt-0.5 block">
              <span className="mr-[0.2em] text-[#A57D39]">{copy.arrive}</span>
              <span className="mr-[0.2em] text-[#A57D39]">{copy.with}</span>
              <span className="relative inline-block">
                <span className="italic font-bold text-[#A57D39]">{copy.style}</span>
                <svg
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-3.5 w-full text-[#C5A869]"
                  viewBox="0 0 180 16"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    ref={brushPathRef}
                    d="M2 12 C 55 3, 125 3, 178 10"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="hero-stagger-item mt-5 max-w-md font-sans text-sm leading-relaxed text-[#171A18]/80 sm:text-[0.98rem]">
            {copy.desc}
          </p>

          <div className="hero-stagger-item mt-7 flex flex-wrap items-center gap-3.5">
            <motion.button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.015 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B2B1C] px-6 py-3.5 text-xs font-manrope font-semibold text-white shadow-[0_12px_28px_rgba(11,43,28,0.22)] transition hover:bg-[#123D29] cursor-pointer"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                <MessageCircle className="h-3.5 w-3.5 text-white" />
              </span>
              <span>{copy.chatWhatsapp}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              onClick={onExploreTrips}
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.01 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-full border border-[#C5A869]/80 bg-[#F6F4EE] px-5 py-3.5 text-xs font-manrope font-semibold text-[#171A18] shadow-xs transition hover:border-[#0B2B1C] hover:bg-white cursor-pointer"
            >
              <span>{copy.exploreTrips}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0B2B1C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>

          {/* Compact Interactive Trust Highlights */}
          <div className="hero-stagger-item mt-7 grid max-w-[360px] grid-cols-2 gap-2.5">
            {[
              { icon: BusFront, label: copy.features[0] },
              { icon: ShieldCheck, label: copy.features[1] },
              { icon: Users, label: copy.features[2] },
              { icon: MapPinned, label: copy.features[3] },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  whileHover={prefersReduced ? undefined : { y: -2, scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="group flex items-center gap-2 rounded-xl border border-[#C5A869]/30 bg-white/75 px-2.5 py-2 shadow-2xs backdrop-blur-sm transition-colors hover:border-[#C5A869] hover:bg-white"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFE7D6] text-[#0B2B1C] transition-colors group-hover:bg-[#0B2B1C] group-hover:text-[#C5A869]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[11px] font-manrope font-medium leading-tight text-[#171A18]/85">
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className="hero-stagger-item mt-7 hidden lg:flex items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreTrips}
              aria-label="Scroll to tour packages"
              className="group flex h-11 w-6 items-center justify-center rounded-full border border-[#0B2B1C]/25 bg-white/80 text-[#0B2B1C] shadow-2xs transition hover:border-[#C5A869] hover:bg-white cursor-pointer"
            >
              <motion.span
                animate={prefersReduced ? undefined : { y: [-2, 3, -2] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="h-3.5 w-3.5 text-[#8E6F3A]" />
              </motion.span>
            </button>
            <button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              className="group inline-flex items-center gap-2 rounded-full border border-[#C5A869]/45 bg-white/80 px-3.5 py-1.5 text-[11px] font-manrope font-medium text-[#171A18]/75 shadow-2xs backdrop-blur-sm transition hover:border-[#0B2B1C] hover:bg-white hover:text-[#0B2B1C] cursor-pointer"
            >
              <MapPin className="h-3.5 w-3.5 text-[#C5A869] transition-transform group-hover:scale-110" />
              <span>Calicut • Balussery • Thiruvambady</span>
            </button>
          </div>
        </div>
      </div>

      {/* FULL-BLEED 45° INTERLOCKING DIAGONAL TRIPTYCH SHOWCASE */}
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[78%] w-full h-[500px] sm:h-[560px] lg:h-full">
        <div className="w-full h-full relative overflow-hidden">
          {/* DESKTOP 45° INTERLOCKING GEOMETRY */}
          <div className="hidden lg:block w-full h-full relative">
            {/* 1. MAIN UPPER-RIGHT BUS PANEL: Ayilyam Coach (clear roof + AYILYAM banner) */}
            <div
              className="absolute left-[39%] top-0 w-[61%] h-[72%] overflow-hidden"
              style={{
                clipPath: 'polygon(36.07% 0%, 100% 0%, 100% 16.67%, 39.67% 100%, 0% 50%)',
              }}
            >
              {renderAnimatedSlide(activeSlide.main, 'desktop-main')}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-black/10" />
            </div>

            {/* 2. LOWER-LEFT SLANTED PANEL: Fleet Vehicle Showcase */}
            <div
              className="absolute left-0 top-[36%] w-[63.2%] h-[64%] overflow-hidden"
              style={{ clipPath: 'polygon(61.71% 0%, 100% 56.25%, 72.94% 100%, 0% 100%)' }}
            >
              {renderAnimatedSlide(activeSlide.lowerLeft, 'desktop-left')}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            </div>

            {/* 3. LOWER-RIGHT SLANTED PANEL: Twin Coaches & Travel Groups */}
            <div
              className="absolute left-[46.1%] top-[12%] w-[53.9%] h-[88%] overflow-hidden"
              style={{ clipPath: 'polygon(31.73% 68.18%, 100% 0%, 100% 100%, 0% 100%)' }}
            >
              {renderAnimatedSlide(activeSlide.lowerRight, 'desktop-right')}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            </div>

            {/* WARM CREAM (#F6F4EE) CHANNELS FLANKED BY CRISP GOLD (#C5A869) BORDERS */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              aria-hidden="true"
            >
              {/* Outer left 3px gold edge separating cream background from collage */}
              <line
                x1="61"
                y1="0"
                x2="0"
                y2="100"
                stroke="#C5A869"
                strokeWidth="3.2"
                vectorEffect="non-scaling-stroke"
              />

              {/* Gold edge backing for internal channels (drawn first, wider) */}
              <line
                x1="39"
                y1="36"
                x2="63.2"
                y2="72"
                stroke="#C5A869"
                strokeWidth="16"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="46.1"
                y1="100"
                x2="100"
                y2="12"
                stroke="#C5A869"
                strokeWidth="16"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="63.2"
                y1="72"
                x2="82"
                y2="100"
                stroke="#C5A869"
                strokeWidth="16"
                vectorEffect="non-scaling-stroke"
              />

              {/* Crisp #F6F4EE cream channels creating interlocking tile framing */}
              <line
                x1="39"
                y1="36"
                x2="63.2"
                y2="72"
                stroke="#F6F4EE"
                strokeWidth="11"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="46.1"
                y1="100"
                x2="100"
                y2="12"
                stroke="#F6F4EE"
                strokeWidth="11"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="63.2"
                y1="72"
                x2="82"
                y2="100"
                stroke="#F6F4EE"
                strokeWidth="11"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* MOBILE / TABLET (< lg) FULL-BLEED 3-PANEL STACKED SHOWCASE */}
          <div className="lg:hidden w-full h-full relative">
            <div
              className="absolute inset-x-0 top-0 h-[66%] overflow-hidden"
              style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 72%, 44% 100%, 0% 80%)' }}
            >
              {renderAnimatedSlide(activeSlide.main, 'mobile-main')}
            </div>
            <div
              className="absolute left-0 bottom-0 w-[46%] h-[46%] overflow-hidden"
              style={{ clipPath: 'polygon(0% 0%, 96% 29%, 74% 100%, 0% 100%)' }}
            >
              {renderAnimatedSlide(activeSlide.lowerLeft, 'mobile-left')}
            </div>
            <div
              className="absolute right-0 bottom-0 w-[66%] h-[52%] overflow-hidden"
              style={{ clipPath: 'polygon(15% 36%, 100% 0%, 100% 100%, 0% 100%)' }}
            >
              {renderAnimatedSlide(activeSlide.lowerRight, 'mobile-right')}
            </div>
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              aria-hidden="true"
            >
              <line x1="0" y1="53" x2="44" y2="66" stroke="#C5A869" strokeWidth="14" vectorEffect="non-scaling-stroke" />
              <line x1="44" y1="66" x2="100" y2="48" stroke="#C5A869" strokeWidth="14" vectorEffect="non-scaling-stroke" />
              <line x1="44" y1="66" x2="34" y2="100" stroke="#C5A869" strokeWidth="14" vectorEffect="non-scaling-stroke" />
              <line x1="0" y1="53" x2="44" y2="66" stroke="#F6F4EE" strokeWidth="9" vectorEffect="non-scaling-stroke" />
              <line x1="44" y1="66" x2="100" y2="48" stroke="#F6F4EE" strokeWidth="9" vectorEffect="non-scaling-stroke" />
              <line x1="44" y1="66" x2="34" y2="100" stroke="#F6F4EE" strokeWidth="9" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>

          {/* CAROUSEL CONTROL PILL OVER TOP-RIGHT SKY AREA */}
          <div className="absolute top-6 right-8 z-20 inline-flex items-center gap-2 rounded-full border border-[#C5A869]/45 bg-[#F6F4EE]/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
            <button
              type="button"
              onClick={() =>
                setSlideIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous coach view"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#0B2B1C]/15 text-[#171A18] transition hover:bg-[#0B2B1C] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <div className="flex items-center gap-1.5 px-1">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Select hero slide ${idx + 1}`}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    idx === slideIdx
                      ? 'w-5 bg-[#0B2B1C]/20'
                      : 'w-1.5 bg-[#0B2B1C]/30 hover:bg-[#0B2B1C]/50'
                  }`}
                >
                  {idx === slideIdx && (
                    <motion.span
                      layoutId="heroSlideIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#0B2B1C]"
                    />
                  )}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSlideIdx((p) => (p + 1) % HERO_SLIDES.length)}
              aria-label="Next coach view"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#0B2B1C]/15 text-[#171A18] transition hover:bg-[#0B2B1C] hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* 3 FLOATING WARM-CREAM GLASS PILLS ALONG THE DIAGONAL SEAMS */}
          {/* Top-left straddling the main diagonal edge: 49 & 34 Seater AC Coaches */}
          <motion.div
            whileHover={prefersReduced ? undefined : { y: -3, scale: 1.02 }}
            className="hero-float-pill hidden sm:inline-flex items-center gap-2.5 absolute top-6 left-4 lg:top-[11%] lg:left-[45%] z-20 rounded-full border border-[#C5A869]/40 bg-[#F6F4EE]/95 px-4 py-2 text-xs font-manrope font-semibold text-[#171A18] shadow-lg backdrop-blur-md"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EFE7D6] text-[#0B2B1C]">
              <BusFront className="h-3.5 w-3.5" />
            </span>
            <span>{copy.coachesBadge}</span>
          </motion.div>

          {/* Bottom-left over hairpin road panel: 1000+ Happy Travelers */}
          <motion.div
            ref={counterPillRef}
            whileHover={prefersReduced ? undefined : { y: -3, scale: 1.02 }}
            className="hero-float-pill inline-flex items-center gap-2.5 absolute bottom-6 left-4 sm:bottom-8 sm:left-6 lg:bottom-[20%] lg:left-[31%] z-20 rounded-full border border-[#C5A869]/40 bg-[#F6F4EE]/95 px-4 py-2 text-xs font-manrope font-semibold text-[#171A18] shadow-lg backdrop-blur-md"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EFE7D6] text-[#0B2B1C]">
              <Users className="h-3.5 w-3.5" />
            </span>
            <span>
              <span className="font-bold tabular-nums text-[#0B2B1C]">{travelerCount}+</span>{' '}
              {copy.happyTravelers}
            </span>
          </motion.div>

          {/* Bottom-right over tea hills panel: Calicut • Wayanad • Munnar */}
          <motion.div
            whileHover={prefersReduced ? undefined : { y: -3, scale: 1.02 }}
            className="hero-float-pill hidden sm:inline-flex items-center gap-2.5 absolute bottom-8 right-6 lg:bottom-[15%] lg:right-[6%] z-20 rounded-full border border-[#C5A869]/40 bg-[#F6F4EE]/95 px-4 py-2 text-xs font-manrope font-semibold text-[#171A18] shadow-lg backdrop-blur-md"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EFE7D6] text-[#0B2B1C]">
              <MapPin className="h-3.5 w-3.5" />
            </span>
            <span>{copy.routesBadge}</span>
          </motion.div>
        </div>
      </div>
      {/* Branch Location Selector Modal */}
      <BranchSelectModal
        open={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        buildMessage={(branchName) =>
          lang === 'ml'
            ? `നമസ്കാരം അയിലം ടൂർസ് & ട്രാവൽസ് (${branchName}), ടൂർ പാക്കേജുകളെയും വാഹന ബുക്കിംഗിനെയും കുറിച്ച് അറിയാൻ ആഗ്രഹിക്കുന്നു.`
            : `${WHATSAPP_MESSAGES.general} (Branch: ${branchName})`
        }
      />
    </section>
  );
};
