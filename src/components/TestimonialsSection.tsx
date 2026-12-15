import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { UI_COPY, useLanguage } from '../context/LanguageContext';
import { ImageLightbox } from './Modals';

gsap.registerPlugin(ScrollTrigger);

interface GalleryPhoto {
  src: string;
  alt: string;
}

const ROW_ONE_PHOTOS: GalleryPhoto[] = [
  { src: '/images/real/tour-group-adiyogi.jpeg', alt: 'AYILYAM group tour at Coimbatore Adiyogi' },
  { src: '/images/real/bus-34-beach.jpeg', alt: 'AYILYAM 34 Seater coach beside Kerala coast' },
  { src: '/images/real/fleet-duo-hills.jpeg', alt: 'AYILYAM twin coaches in misty green hills' },
  { src: '/images/real/tour-adiyogi-night.jpeg', alt: 'Night illumination memory at Adiyogi tour' },
  { src: '/images/real/bus-duo-sunset.jpg', alt: 'AYILYAM flagship coaches at golden sunset' },
  { src: '/images/real/tour-group-bus.jpeg', alt: 'Travelers posing in front of AYILYAM coach' },
];

const ROW_TWO_PHOTOS: GalleryPhoto[] = [
  { src: '/images/real/bus-34-kerala-green.jpeg', alt: 'AYILYAM coach surrounded by Kerala paddy fields' },
  { src: '/images/real/traveller.jpeg', alt: 'AYILYAM Executive Tempo Traveller on night highway' },
  { src: '/images/real/bus-millennium-front.jpeg', alt: 'AYILYAM Millennium 49 Seater luxury coach' },
  { src: '/images/real/bus-ayilyam-night.jpeg', alt: 'AYILYAM coach ambient night lighting' },
  { src: '/images/real/cruiser.jpeg', alt: 'AYILYAM Force Trax Cruiser for mountain trips' },
  { src: '/images/real/fleet-duo-palms.jpeg', alt: 'AYILYAM twin coaches amidst coconut palms' },
];

const ALL_GALLERY_PHOTOS = [...ROW_ONE_PHOTOS, ...ROW_TWO_PHOTOS];

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [pausedRow, setPausedRow] = useState<'none' | 'top' | 'bottom'>('none');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].testimonials;

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-header',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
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

  const renderAnimatedRow = (
    photos: GalleryPhoto[],
    direction: 'left' | 'right',
    rowOffset: number,
    rowId: 'top' | 'bottom'
  ) => {
    const items = prefersReduced ? photos : [...photos, ...photos];
    const isPaused = pausedRow === rowId;

    return (
      <div
        className="relative w-full overflow-hidden py-2"
        onMouseEnter={() => setPausedRow(rowId)}
        onMouseLeave={() => setPausedRow('none')}
      >
        <div
          style={
            prefersReduced
              ? undefined
              : {
                  animation: `${
                    direction === 'left' ? 'gallery-marquee-left' : 'gallery-marquee-right'
                  } ${direction === 'left' ? 38 : 44}s linear infinite`,
                  animationPlayState: isPaused ? 'paused' : 'running',
                }
          }
          className={`flex w-max gap-5 sm:gap-7 will-change-transform ${
            prefersReduced ? 'flex-wrap justify-center w-full px-5' : ''
          }`}
        >
          {items.map((photo, idx) => {
            const globalIndex = rowOffset + (idx % photos.length);
            const isEven = idx % 2 === 0;
            return (
              <motion.button
                key={`${rowId}-${photo.src}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(globalIndex)}
                aria-label={`View ${photo.alt}`}
                whileHover={prefersReduced ? undefined : { y: -6, scale: 1.025 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="group relative h-52 w-72 shrink-0 overflow-hidden rounded-3xl border border-[#C6A15B]/35 bg-[#0B2B1C] shadow-[0_16px_42px_rgba(11,43,28,0.1)] transition-shadow duration-300 hover:border-[#C6A15B] hover:shadow-[0_24px_54px_rgba(11,43,28,0.18)] sm:h-64 sm:w-88 cursor-pointer focus:outline-none"
              >
                <motion.img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          scale: isEven ? [1, 1.07, 1] : [1.06, 1, 1.06],
                        }
                  }
                  transition={{
                    duration: isEven ? 9 : 11,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-full w-full object-cover object-center"
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section
      id="travel-gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="text-center">
          <span className="gallery-header inline-block font-script text-3xl text-[#C6A15B]">
            {copy.script}
          </span>
          <h2 className="gallery-header mt-1 font-serif text-3xl font-semibold tracking-tight text-[#0B2B1C] sm:text-4xl lg:text-[2.7rem]">
            {copy.heading}
          </h2>
        </div>
      </div>

      {/* Dual-Row Animated Image-Only Travel Reel */}
      <div className="relative mt-10 space-y-5">
        {/* Soft white horizontal edge fade for seamless continuous reel */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-28" />

        {renderAnimatedRow(ROW_ONE_PHOTOS, 'left', 0, 'top')}
        {renderAnimatedRow(ROW_TWO_PHOTOS, 'right', ROW_ONE_PHOTOS.length, 'bottom')}
      </div>

      {/* Fullscreen Zoom & Swipe Gallery Lightbox */}
      <ImageLightbox
        open={lightboxIndex !== null}
        photos={ALL_GALLERY_PHOTOS.map((p) => p.src)}
        initialIndex={lightboxIndex ?? 0}
        title={copy.heading}
        subtitle="AYILYAM TOURS & TRAVELS"
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
};
