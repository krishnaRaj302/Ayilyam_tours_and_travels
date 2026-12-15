import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Armchair,
  Award,
  BadgeIndianRupee,
  Clock,
  Route,
  HeartHandshake,
  Maximize2,
} from 'lucide-react';
import { ImageLightbox } from './Modals';
import { WHATSAPP_MESSAGES } from '../config/contact';
import { UI_COPY, useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_REASONS = [
  {
    icon: Armchair,
    title: 'Comfortable Travel',
    desc: 'Push-back seating, smooth suspension, and spotless cabin interiors.',
  },
  {
    icon: Award,
    title: 'Experienced Drivers',
    desc: 'Seasoned Kerala & interstate ghat professionals who put safety first.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Affordable Packages',
    desc: 'Transparent quotes with zero hidden fees for families and groups.',
  },
  {
    icon: Clock,
    title: 'Timely Service',
    desc: 'Punctual departures from Calicut, Balussery, Thiruvambady & Thambalamanna.',
  },
  {
    icon: Route,
    title: 'Custom Tours',
    desc: 'Tailored itineraries for weddings, temple circuits, colleges & holidays.',
  },
  {
    icon: HeartHandshake,
    title: 'Trusted by Thousands',
    desc: 'Generations of loyal travellers across Kozhikode and beyond.',
  },
];

export const WhyChooseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const [zoomOpen, setZoomOpen] = useState(false);
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].why;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-photo-frame',
        { clipPath: 'inset(10% 0% 10% 0% round 1.5rem)', opacity: 0.4 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.to(photoRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        '.why-item',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-ayilyam"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8F5EF] py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: Scenic Real Photo of AYILYAM Coach Amid Lush Kerala Greenery */}
        <div className="relative lg:col-span-6">
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label="Zoom Ayilyam bus image fullscreen"
            className="why-photo-frame group relative block aspect-[4/5] max-h-[620px] w-full overflow-hidden rounded-3xl bg-[#0B2B1C] text-left shadow-[0_28px_65px_rgba(11,43,28,0.16)] cursor-zoom-in"
          >
            <img
              ref={photoRef}
              src="/images/real/bus-ayilyam-kerala.jpeg"
              alt="AYILYAM Holidays tourist bus parked beside lush green Kerala paddy fields and coconut palms"
              loading="lazy"
              className="h-[112%] w-full object-cover object-center -mt-[6%] transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2B1C]/75 via-transparent to-transparent" />

            <span className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#0B2B1C]/80 px-3 py-1.5 text-[10px] font-manrope font-semibold uppercase tracking-[0.14em] text-[#DFC082] backdrop-blur-md transition group-hover:bg-[#C6A15B] group-hover:text-[#0B2B1C]">
              <Maximize2 className="h-3 w-3" />
              <span>Zoom</span>
            </span>

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
              <div>
                <p className="text-[11px] font-manrope font-semibold uppercase tracking-[0.2em] text-[#DFC082]">
                  {copy.photoTag}
                </p>
                <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold">
                  {copy.photoHeading}
                </p>
              </div>
            </div>
          </button>

          {/* Subtle gold accent border frame */}
          <div className="pointer-events-none absolute -bottom-4 -right-4 -z-10 hidden h-full w-full rounded-3xl border border-[#C6A15B]/45 sm:block" />
        </div>

        {/* Right: Heading, Editorial Copy & Six Minimal Highlights */}
        <div className="lg:col-span-6">
          <span className="inline-block font-script text-3xl text-[#C6A15B]">
            {copy.script}
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#0B2B1C] sm:text-4xl lg:text-[2.95rem] leading-[1.12]">
            {copy.heading}
          </h2>
          <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-[#171A18]/78 sm:text-lg">
            {copy.sub}
          </p>

          <div className="why-grid mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
            {SERVICE_REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <div key={reason.title} className="why-item flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/40 bg-white text-[#0B2B1C] shadow-xs">
                    <Icon className="h-[18px] w-[18px] stroke-[1.6]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#0B2B1C]">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#171A18]/70">
                      {reason.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ImageLightbox
        open={zoomOpen}
        photos={[
          '/images/real/bus-ayilyam-kerala.jpeg',
          '/images/real/bus-34-beach.jpeg',
          '/images/real/bus-duo-sunset.jpg',
        ]}
        title="Ayilyam Holidays Fleet"
        subtitle="Calicut • Balussery • Thiruvambady • Thambalamanna"
        whatsappMessage={WHATSAPP_MESSAGES.busBooking}
        onClose={() => setZoomOpen(false)}
      />
    </section>
  );
};
