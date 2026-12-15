import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BusFront, Compass, ShieldCheck, Headset } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  {
    icon: BusFront,
    title: 'Premium Tourist Buses',
    subtitle: '49 & 34 seater coaches plus Traveller, Jeep & Cruiser',
  },
  {
    icon: Compass,
    title: 'Exciting Tour Packages',
    subtitle: 'Curated Kerala, Wayanad, Ooty, Coorg & Munnar routes',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Reliable Travel',
    subtitle: 'Veteran ghat drivers & rigorously maintained vehicles',
  },
  {
    icon: Headset,
    title: '24/7 Support',
    subtitle: 'Direct WhatsApp dispatch & journey assistance anytime',
  },
];

export const ServiceHighlights: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.highlight-item',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: barRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, barRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative z-30 -mt-14 px-5 sm:px-8 lg:-mt-16 lg:px-10">
      <div
        ref={barRef}
        className="mx-auto max-w-6xl rounded-2xl border border-[#0B2B1C]/8 bg-[#FFFFFF] px-6 py-6 shadow-[0_22px_60px_rgba(11,43,28,0.1)] sm:px-8 sm:py-7"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#0B2B1C]/10">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="highlight-item flex items-start gap-4 lg:px-6 first:lg:pl-1 last:lg:pr-1"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/35 bg-[#F8F5EF] text-[#0B2B1C]">
                  <Icon className="h-5 w-5 stroke-[1.6]" />
                </div>
                <div>
                  <h2 className="font-serif text-[1.05rem] font-semibold text-[#0B2B1C] leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#171A18]/65">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
