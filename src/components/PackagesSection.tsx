import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, BusFront } from 'lucide-react';
import { TOUR_PACKAGE_TIERS, TourPackageTier } from '../data/ayilyamData';
import { BranchSelectModal } from './BranchSelectModal';
import { UI_COPY, useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface PackagesSectionProps {
  onSelectDestination?: (destinationName: string) => void;
}

type PackageFilterId =
  | 'all'
  | 'one-day'
  | 'one-day-two-night'
  | 'three-day-four-night'
  | 'four-plus-days';

interface TierPresentation {
  fleetPill: string;
  fleetPillMl: string;
  bottomPill: string;
  bottomPillMl: string;
  kicker: string;
  kickerMl: string;
  heading: string;
  headingMl: string;
  routeStops: string[];
  footerLink: string;
  footerLinkMl: string;
  ctaLabel: string;
  ctaLabelMl: string;
}

const TIER_META: Record<string, TierPresentation> = {
  'one-day': {
    fleetPill: 'AC Bus & Tempo Traveller',
    fleetPillMl: 'എസി ബസ് & ടെമ്പോ ട്രാവലർ',
    bottomPill: '1 DAY TRIP • 12 PLACES',
    bottomPillMl: 'ഏകദിന യാത്ര • 12 സ്ഥലങ്ങൾ',
    kicker: '1 Day Destinations',
    kickerMl: 'ഏകദിന പാക്കേജ്',
    heading: 'Popular Day Routes',
    headingMl: 'പ്രശസ്ത ഏകദിന റൂട്ടുകൾ',
    routeStops: ['Calicut', 'Malampuzha', 'Athirappally', 'Vazhachal', 'Munnar'],
    footerLink: 'Route Details • 12+ Places',
    footerLinkMl: 'റൂട്ട് വിവരങ്ങൾ • 12+ സ്ഥലങ്ങൾ',
    ctaLabel: 'Book on WhatsApp',
    ctaLabelMl: 'വാട്‌സ്ആപ്പ് ബുക്കിംഗ്',
  },
  'one-day-two-night': {
    fleetPill: 'Luxury Coach & Van Available',
    fleetPillMl: 'ലക്ഷ്വറി കോച്ച് & വാൻ ലഭ്യം',
    bottomPill: '1D / 2N WEEKEND • 10 PLACES',
    bottomPillMl: '1D / 2N യാത്ര • 10 സ്ഥലങ്ങൾ',
    kicker: '1 Day 2 Night',
    kickerMl: '1 ദിവസം 2 രാത്രി',
    heading: 'Weekend Getaways',
    headingMl: 'വാരാന്ത്യ വിനോദയാത്രകൾ',
    routeStops: ['Calicut', 'Trivandrum', 'Kovalam', 'Varkala', 'Munnar'],
    footerLink: 'View Full Itinerary',
    footerLinkMl: 'മുഴുവൻ പട്ടിക കാണുക',
    ctaLabel: 'Book on WhatsApp',
    ctaLabelMl: 'വാട്‌സ്ആപ്പ് ബുക്കിംഗ്',
  },
  'three-day-four-night': {
    fleetPill: 'Ayilyam Fleet',
    fleetPillMl: 'അയിലം ഫ്ലീറ്റ്',
    bottomPill: '3D / 4N HOLIDAY • 11 PLACES',
    bottomPillMl: '3D / 4N ഹോളിഡേ • 11 സ്ഥലങ്ങൾ',
    kicker: '3 Day 4 Night',
    kickerMl: '3 ദിവസം 4 രാത്രി',
    heading: 'Heritage & Hill Stations',
    headingMl: 'പൈതൃക & ഹിൽ സ്റ്റേഷൻ യാത്രകൾ',
    routeStops: ['Calicut', 'Mysore', 'Ooty', 'Coorg', 'Wayanad'],
    footerLink: 'Explore All 11 Circuits',
    footerLinkMl: '11 റൂട്ടുകളും കാണുക',
    ctaLabel: 'Book on WhatsApp',
    ctaLabelMl: 'വാട്‌സ്ആപ്പ് ബുക്കിംഗ്',
  },
  'four-plus-days': {
    fleetPill: 'All-India Custom Fleet',
    fleetPillMl: 'ഓൾ-ഇന്ത്യ കസ്റ്റം ഫ്ലീറ്റ്',
    bottomPill: '4+ DAYS PREMIUM • 8 ROUTES',
    bottomPillMl: '4+ ദിവസ പ്രീമിയം • 8 റൂട്ടുകൾ',
    kicker: 'Premium Tours',
    kickerMl: 'പ്രീമിയം ടൂറുകൾ',
    heading: 'Pan-India Expeditions',
    headingMl: 'ഓൾ-ഇന്ത്യ പ്രീമിയം ടൂറുകൾ',
    routeStops: ['Kerala', 'Golden Triangle', 'Kashmir', 'Rajasthan', 'Manali'],
    footerLink: 'Custom Tour Planner',
    footerLinkMl: 'കസ്റ്റം ടൂർ പ്ലാനർ',
    ctaLabel: 'Enquire on WhatsApp',
    ctaLabelMl: 'വാട്‌സ്ആപ്പിൽ അന്വേഷിക്കുക',
  },
};

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectDestination }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].packages;

  const [activeFilter, setActiveFilter] = useState<PackageFilterId>('all');
  const [expandedTiers, setExpandedTiers] = useState<Record<string, boolean>>({});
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
          duration: 0.75,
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
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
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

  const filterTabs: { id: PackageFilterId; label: string; labelMl: string }[] = [
    { id: 'all', label: 'All Packages', labelMl: 'എല്ലാ പാക്കേജുകളും' },
    { id: 'one-day', label: '1-Day Trips', labelMl: 'ഏകദിന യാത്രകൾ' },
    { id: 'one-day-two-night', label: '1 Night 2 Days', labelMl: '1 രാത്രി 2 ദിവസം' },
    { id: 'three-day-four-night', label: '3 Night 4 Days', labelMl: '3 രാത്രി 4 ദിവസം' },
    { id: 'four-plus-days', label: 'Pan-India Premium', labelMl: 'പ്രീമിയം ടൂറുകൾ' },
  ];

  const visibleTiers =
    activeFilter === 'all'
      ? TOUR_PACKAGE_TIERS
      : TOUR_PACKAGE_TIERS.filter((t) => t.id === activeFilter);

  const toggleExpandTier = (tierId: string) => {
    setExpandedTiers((prev) => ({ ...prev, [tierId]: !prev[tierId] }));
  };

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
      className="relative overflow-hidden bg-[#F6F4EE] py-20 sm:py-24 border-t border-[#0B2B1C]/8"
    >
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-10">
        {/* Centered Editorial Heading + Filter Tabs */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="pkg-header-anim inline-flex items-center gap-2 text-[11px] font-manrope font-semibold uppercase tracking-[0.26em] text-[#8E6F3A]">
            <span className="h-1 w-1 rounded-full bg-[#C6A15B]" />
            <span>{copy.kicker}</span>
            <span className="h-1 w-1 rounded-full bg-[#C6A15B]" />
          </div>

          <h2 className="pkg-header-anim mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0B2B1C] sm:text-4xl lg:text-[2.85rem] leading-[1.1]">
            {copy.heading}
          </h2>

          <p className="pkg-header-anim mt-3 font-sans text-sm leading-relaxed text-[#171A18]/72 sm:text-[0.95rem]">
            {copy.sub}
          </p>
        </div>

        {/* Centered Pill Filter Bar */}
        <div className="pkg-header-anim mt-7 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter tour packages"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#0B2B1C]/12 bg-[#EFE7D6]/65 p-1.5 shadow-xs backdrop-blur-sm"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-manrope font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-[#0B2B1C]' : 'text-[#171A18]/70 hover:text-[#0B2B1C]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pkgFilterTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-white shadow-xs border border-[#0B2B1C]/10"
                    />
                  )}
                  <span className="relative z-10">{lang === 'ml' ? tab.labelMl : tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Horizontal Architectural Package Cards */}
        <div
          className={`pkg-tiers-grid mt-10 grid grid-cols-1 items-stretch gap-6 ${
            visibleTiers.length === 1 ? 'mx-auto max-w-3xl' : 'lg:grid-cols-2'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleTiers.map((tier) => {
              const meta = TIER_META[tier.id] || TIER_META['one-day'];
              const isExpanded = Boolean(expandedTiers[tier.id]);
              const defaultVisibleCount =
                tier.id === 'three-day-four-night' || tier.id === 'four-plus-days' ? 4 : 6;
              const visibleItems = isExpanded ? tier.items : tier.items.slice(0, defaultVisibleCount);
              const hiddenCount = Math.max(0, tier.items.length - defaultVisibleCount);

              return (
                <motion.article
                  layout
                  key={tier.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="pkg-tier-card group grid h-full grid-cols-1 overflow-hidden rounded-3xl border border-[#0B2B1C]/10 bg-white shadow-[0_14px_38px_rgba(11,43,28,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C6A15B]/60 hover:shadow-[0_24px_54px_rgba(11,43,28,0.12)] sm:grid-cols-[40%_60%]"
                >
                  {/* LEFT PHOTO COLUMN */}
                  <div className="relative min-h-[220px] sm:min-h-full overflow-hidden bg-[#0B2B1C]">
                    <img
                      src={tier.image}
                      alt={tier.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />

                    {/* Top-Left Fleet Pill */}
                    <div className="absolute top-3 left-3 right-3 flex items-start">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/55 bg-[#F6F4EE]/92 px-3 py-1 text-[10px] font-manrope font-semibold text-[#171A18] shadow-sm backdrop-blur-md">
                        <BusFront className="h-3 w-3 text-[#8E6F3A]" />
                        <span>{lang === 'ml' ? meta.fleetPillMl : meta.fleetPill}</span>
                      </span>
                    </div>

                    {/* Bottom-Left Duration & Place Count Pill */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-end">
                      <span className="inline-flex items-center rounded-full border border-white/55 bg-[#F6F4EE]/95 px-3 py-1 text-[10px] font-manrope font-bold uppercase tracking-[0.12em] text-[#0B2B1C] shadow-sm backdrop-blur-md">
                        {lang === 'ml' ? meta.bottomPillMl : meta.bottomPill}
                      </span>
                    </div>
                  </div>

                  {/* RIGHT CONTENT COLUMN */}
                  <div className="flex flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="text-[11px] font-manrope font-semibold text-[#8E6F3A]">
                        {lang === 'ml' ? meta.kickerMl : meta.kicker}
                      </p>
                      <h3 className="mt-0.5 font-serif text-xl sm:text-2xl font-semibold text-[#0B2B1C]">
                        {lang === 'ml' ? meta.headingMl : meta.heading}
                      </h3>

                      {/* Visual Route Node Timeline Strip */}
                      <div className="relative mt-4 pb-1">
                        <div className="relative grid grid-cols-5 items-center">
                          <div className="absolute left-[10%] right-[10%] top-1.5 h-[1.5px] bg-[#0B2B1C]/20" />
                          {meta.routeStops.map((stop, idx) => (
                            <div
                              key={stop}
                              className="relative z-10 flex flex-col items-center text-center"
                            >
                              <span
                                className={`h-3 w-3 rounded-full border-2 ${
                                  idx === 0
                                    ? 'border-[#C6A15B] bg-[#0B2B1C]'
                                    : 'border-[#0B2B1C] bg-[#0B2B1C]'
                                }`}
                              />
                              <span className="mt-1.5 w-full truncate px-0.5 text-[9.5px] font-manrope font-medium text-[#171A18]/75">
                                {stop}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Destination Tag Pills (Click to pre-fill Custom Tour Builder) */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {visibleItems.map((item) => (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => handleOpenDestination(tier, item.name)}
                            className="group/pill inline-flex items-center gap-1 rounded-full border border-[#0B2B1C]/12 bg-[#FAF9F5] px-2.5 py-1 text-[10.5px] font-manrope font-medium text-[#171A18]/85 transition-all hover:border-[#C6A15B] hover:bg-[#EFE7D6]/70 hover:text-[#0B2B1C] cursor-pointer"
                          >
                            <MapPin
                              className={`h-3 w-3 shrink-0 ${tier.dotColor} transition-transform duration-200 group-hover/pill:scale-110`}
                            />
                            <span>
                              {item.name}
                              {item.durationHint ? ` (${item.durationHint})` : ''}
                            </span>
                          </button>
                        ))}

                        {hiddenCount > 0 && (
                          <button
                            type="button"
                            onClick={() => toggleExpandTier(tier.id)}
                            className="inline-flex items-center rounded-full border border-[#C6A15B]/45 bg-white px-2.5 py-1 text-[10.5px] font-manrope font-semibold text-[#0B2B1C] transition hover:border-[#0B2B1C] hover:bg-[#FAF9F5] cursor-pointer"
                          >
                            {isExpanded
                              ? lang === 'ml'
                                ? 'ചുരുക്കുക'
                                : 'Show Less'
                              : `+${hiddenCount} ${lang === 'ml' ? 'കൂടുതൽ' : 'More Places'}`}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Single-line Footer Action Strip */}
                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#0B2B1C]/10 pt-3.5">
                      <button
                        type="button"
                        onClick={() => toggleExpandTier(tier.id)}
                        className="truncate text-[11px] font-manrope font-semibold text-[#0B2B1C]/80 transition hover:text-[#0B2B1C] cursor-pointer"
                      >
                        {lang === 'ml' ? meta.footerLinkMl : meta.footerLink}
                      </button>

                      <motion.button
                        type="button"
                        onClick={() => handleOpenDestination(tier)}
                        whileHover={prefersReduced ? undefined : { y: -1.5 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                        className="group/btn inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0B2B1C] px-3.5 py-2 text-[11px] font-manrope font-semibold text-[#F8F5EF] shadow-sm transition hover:bg-[#123D29] cursor-pointer"
                      >
                        <span>{lang === 'ml' ? meta.ctaLabelMl : meta.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B] transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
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
