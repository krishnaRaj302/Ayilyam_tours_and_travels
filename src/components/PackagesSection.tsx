import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, Plane, Compass, Luggage } from 'lucide-react';
import { TOUR_PACKAGE_TIERS, TourPackageTier } from '../data/ayilyamData';
import { BranchSelectModal } from './BranchSelectModal';
import { UI_COPY, useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface PackagesSectionProps {
  onSelectDestination?: (destinationName: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectDestination }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].packages;
  const [selectedEnquiry, setSelectedEnquiry] = useState<{
    tierBadge: string;
    destinationName?: string;
  } | null>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pkg-header-anim',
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

      gsap.fromTo(
        '.pkg-tier-card',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pkg-tiers-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleOpenDestination = (tier: TourPackageTier, destinationName?: string) => {
    if (destinationName && onSelectDestination) {
      onSelectDestination(destinationName);
      return;
    }
    setSelectedEnquiry({
      tierBadge: tier.badge,
      destinationName,
    });
  };

  const buildPackageMessage = (branchName: string) => {
    if (lang === 'ml') {
      if (!selectedEnquiry) {
        return `നമസ്കാരം അയിലം ടൂർസ് & ട്രാവൽസ് (${branchName}), ടൂർ പാക്കേജുകളെക്കുറിച്ച് അന്വേഷിക്കാൻ ആഗ്രഹിക്കുന്നു.`;
      }
      if (selectedEnquiry.destinationName) {
        return `നമസ്കാരം അയിലം ടൂർസ് & ട്രാവൽസ് (${branchName}), ${selectedEnquiry.destinationName} (${selectedEnquiry.tierBadge}) ടൂർ പാക്കേജിനെക്കുറിച്ച് വിശദാംശങ്ങൾ അറിയാൻ ആഗ്രഹിക്കുന്നു.`;
      }
      return `നമസ്കാരം അയിലം ടൂർസ് & ട്രാവൽസ് (${branchName}), ${selectedEnquiry.tierBadge} യാത്രാ പാക്കേജുകളെക്കുറിച്ച് നിരക്കുകൾ അറിയാൻ ആഗ്രഹിക്കുന്നു.`;
    }
    if (!selectedEnquiry) {
      return `Hello Ayilyam Tours & Travels (${branchName}), I would like to enquire about your tour packages.`;
    }
    if (selectedEnquiry.destinationName) {
      return `Hello Ayilyam Tours & Travels (${branchName}), I would like to enquire about the ${selectedEnquiry.destinationName} (${selectedEnquiry.tierBadge}) tour package.`;
    }
    return `Hello Ayilyam Tours & Travels (${branchName}), I would like to explore your ${selectedEnquiry.tierBadge} options and get a quote.`;
  };

  return (
    <section
      id="packages"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="pkg-header-anim inline-flex items-center gap-2.5 text-[11px] font-manrope font-semibold uppercase tracking-[0.22em] text-[#0B2B1C]/70">
              <span>{copy.kicker}</span>
              <span className="h-[1px] w-6 bg-[#C6A15B]" />
              <Plane className="h-3.5 w-3.5 text-[#0B2B1C]" />
            </div>

            <h2 className="pkg-header-anim mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0B2B1C] sm:text-4xl lg:text-[2.85rem] leading-[1.08]">
              {copy.heading}
            </h2>
          </div>

          <p className="pkg-header-anim max-w-md font-sans text-sm leading-relaxed text-[#171A18]/72 sm:text-[0.95rem]">
            {copy.sub}
          </p>
        </div>

        {/* 4-Column Package Tier Grid matching reference details */}
        <div className="pkg-tiers-grid mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {TOUR_PACKAGE_TIERS.map((tier) => (
            <article
              key={tier.id}
              className="pkg-tier-card group flex flex-col justify-between rounded-3xl border border-[#0B2B1C]/10 bg-[#FAF9F5] p-5 shadow-[0_14px_38px_rgba(11,43,28,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C6A15B]/60 hover:shadow-[0_24px_54px_rgba(11,43,28,0.14)]"
            >
              <div>
                {/* Top Duration Pill Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-manrope font-bold uppercase tracking-[0.14em] ${tier.badgeBg} ${tier.badgeText}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    <span>{tier.badge}</span>
                  </span>
                </div>

                {/* Clean Editorial Visual Header with Package Details Overlay */}
                <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0B2B1C]">
                  <img
                    src={tier.image}
                    alt={tier.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061810]/95 via-[#0B2B1C]/40 to-[#0B2B1C]/20" />

                  {/* Top Package Details Chips on Image */}
                  <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#C6A15B]/55 bg-[#0B2B1C]/82 px-2.5 py-0.5 text-[9px] font-manrope font-bold uppercase tracking-[0.14em] text-[#DFC082] backdrop-blur-md">
                      <MapPin className="h-2.5 w-2.5 text-[#C6A15B]" />
                      <span>{tier.items.length} Places</span>
                    </span>
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-black/35 px-2.5 py-0.5 text-[9px] font-manrope font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                      {tier.id === 'one-day'
                        ? '1 Day Trip'
                        : tier.id === 'one-day-two-night'
                          ? '1D / 2N'
                          : tier.id === 'three-day-four-night'
                            ? '3D / 4N'
                            : '4+ Days'}
                    </span>
                  </div>

                  {/* Bottom Title & Featured Destinations Details */}
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 text-white">
                    <div className="flex items-end justify-between gap-2">
                      <h3 className="font-serif text-lg font-semibold leading-tight">
                        {tier.title}
                      </h3>
                      <Compass className="h-4 w-4 shrink-0 text-[#DFC082]" />
                    </div>
                    <p className="mt-1 truncate text-[10px] font-manrope font-medium tracking-wide text-[#F8F5EF]/88">
                      {tier.items
                        .slice(0, 3)
                        .map((i) => i.name)
                        .join(' • ')}
                      {tier.items.length > 3 && (
                        <span className="text-[#DFC082]"> +{tier.items.length - 3} more</span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Section Label */}
                <p className="mt-5 text-[10px] font-manrope font-bold uppercase tracking-[0.2em] text-[#171A18]/50">
                  {tier.sectionLabel}
                </p>

                {/* Interactive Destination List */}
                <ul className="mt-3 space-y-1.5">
                  {tier.items.map((item) => (
                    <li key={item.name}>
                      <button
                        type="button"
                        onClick={() => handleOpenDestination(tier, item.name)}
                        className="group/item flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-[13px] font-sans text-[#171A18]/85 transition-colors duration-200 hover:bg-[#E8EFE6]/75 hover:text-[#0B2B1C] cursor-pointer"
                      >
                        <span className="flex items-center gap-2 min-w-0 transition-transform duration-200 group-hover/item:translate-x-1">
                          <MapPin
                            className={`h-3.5 w-3.5 shrink-0 ${tier.dotColor} transition-transform duration-200 group-hover/item:scale-110`}
                          />
                          <span className="truncate font-medium">
                            {item.name}
                            {item.durationHint && (
                              <span className="ml-1.5 text-xs font-normal text-[#171A18]/55">
                                — {item.durationHint}
                              </span>
                            )}
                          </span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 text-[#0B2B1C] transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Count + Explore Package CTA */}
              <div className="mt-6 border-t border-[#0B2B1C]/10 pt-4">
                <div className="flex items-center gap-2 text-[10px] font-manrope font-bold uppercase tracking-[0.16em] text-[#171A18]/55">
                  <Luggage className="h-3.5 w-3.5 text-[#C6A15B]" />
                  <span>{tier.footerLabel}</span>
                </div>

                <motion.button
                  type="button"
                  onClick={() => handleOpenDestination(tier)}
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B2B1C] px-4 py-3 text-xs font-manrope font-semibold uppercase tracking-[0.14em] text-[#F8F5EF] shadow-sm transition hover:bg-[#123D29] cursor-pointer"
                >
                  <span>{copy.exploreBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" />
                </motion.button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Shared Branch Selector Modal for Package Enquiries */}
      <BranchSelectModal
        open={selectedEnquiry !== null}
        onClose={() => setSelectedEnquiry(null)}
        title={
          selectedEnquiry?.destinationName
            ? `Enquire: ${selectedEnquiry.destinationName}`
            : `Explore ${selectedEnquiry?.tierBadge ?? 'Tour Package'}`
        }
        subtitle="Select your nearest Ayilyam branch to send this package enquiry directly on WhatsApp."
        buildMessage={buildPackageMessage}
      />
    </section>
  );
};
