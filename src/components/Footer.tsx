import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Instagram,
  MessageCircle,
  Phone,
  MapPin,
  ArrowUpRight,
  ArrowUp,
  Navigation,
  Linkedin,
} from 'lucide-react';
import { AyilyamLogo } from './AyilyamLogo';
import { BRANCH_OFFICES, COMPANY_INFO, WHATSAPP_MESSAGES, getWhatsAppUrl } from '../config/contact';
import { UI_COPY, useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onNavigate: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const year = new Date().getFullYear();
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].footer;
  const nav = UI_COPY[lang].nav;

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-anim-col',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.footer-branch-card',
        { y: 32, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.footer-bottom-bar',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: 0.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.to('.footer-glow-orb', {
        y: -16,
        x: 18,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, footerRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative overflow-hidden bg-[#0B2B1C] text-[#F8F5EF] pt-16 pb-10 border-t border-[#C6A15B]/30"
    >
      {/* Animated Ambient Gold Glows & Curved Kerala Route Line */}
      <div
        className="footer-glow-orb pointer-events-none absolute -top-24 left-1/2 h-52 w-[660px] -translate-x-1/2 rounded-full bg-[#C6A15B]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="footer-glow-orb pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-[#C6A15B]/10 blur-3xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 1440 260"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 w-full opacity-20"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M-40 190 C 260 110, 540 220, 880 120 C 1130 48, 1300 115, 1480 65"
          stroke="#C6A15B"
          strokeWidth="1.4"
          initial={prefersReduced ? undefined : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />
        <motion.path
          d="M-40 215 C 280 140, 560 245, 900 145 C 1150 75, 1320 135, 1480 90"
          stroke="#C6A15B"
          strokeWidth="1"
          strokeDasharray="6 7"
          initial={prefersReduced ? undefined : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 2.1, ease: 'easeOut', delay: 0.15 }}
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Row: Brand Statement + Quick Nav + Regional Branch Cards */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-start">
          {/* Brand Column */}
          <div className="footer-anim-col lg:col-span-4">
            <motion.div
              whileHover={prefersReduced ? undefined : { x: 2 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="inline-block"
            >
              <AyilyamLogo variant="light" size="lg" />
            </motion.div>
            <p className="mt-4 font-script text-3xl text-[#C6A15B]">
              {COMPANY_INFO.tagline}
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#F8F5EF]/75">
              {copy.desc}
            </p>

            {/* Animated Social Pill */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/45 bg-white/5 px-4 py-2 text-xs font-manrope font-medium text-[#F8F5EF] shadow-sm transition-colors hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#0B2B1C]"
                aria-label="Follow Ayilyam Tours & Travels on Instagram"
              >
                <Instagram className="h-4 w-4 transition-transform duration-300 group-hover:rotate-6" />
                <span>@{COMPANY_INFO.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </div>
          </div>

          {/* Explore Links Column */}
          <div className="footer-anim-col lg:col-span-2">
            <h3 className="text-[11px] font-manrope font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
              {copy.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-sans text-[#F8F5EF]/80">
              {[
                { label: nav.home, target: 'hero' },
                { label: nav.fleet, target: 'fleet' },
                { label: nav.packages, target: 'packages' },
                { label: nav.booking, target: 'booking-banner' },
                { label: nav.about, target: 'why-ayilyam' },
              ].map((link) => (
                <li key={link.target}>
                  <motion.button
                    type="button"
                    onClick={() => onNavigate(link.target)}
                    whileHover={prefersReduced ? undefined : { x: 4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A15B] cursor-pointer"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Two Distinct Animated Regional Office Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            {BRANCH_OFFICES.map((branch) => {
              const area = lang === 'ml' ? branch.areaLabelMl : branch.areaLabel;
              const name = lang === 'ml' ? branch.nameMl : branch.name;
              const btnText =
                branch.id === 'thiruvambady' ? copy.whatsappThiruvambady : copy.whatsappBalussery;

              return (
                <motion.div
                  key={branch.id}
                  whileHover={prefersReduced ? undefined : { y: -5 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="footer-branch-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C6A15B]/25 bg-[#082216]/90 p-5 shadow-lg transition-colors duration-300 hover:border-[#C6A15B]/75 hover:shadow-[0_22px_50px_rgba(0,0,0,0.3)]"
                >
                  {/* Subtle top hover gold shimmer */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C6A15B]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-manrope font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C6A15B] opacity-60" />
                          <MapPin className="relative h-3 w-3 -ml-0.5 -mt-0.5" />
                        </span>
                        <span>{area}</span>
                      </span>

                      <a
                        href={branch.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#C6A15B]/35 bg-[#0B2B1C] px-2.5 py-1 text-[9.5px] font-manrope font-semibold uppercase tracking-[0.12em] text-[#DFC082] transition hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#0B2B1C]"
                      >
                        <Navigation className="h-2.5 w-2.5" />
                        <span>{lang === 'ml' ? 'മാപ്പ്' : 'Map'}</span>
                      </a>
                    </div>

                    <h3 className="mt-2.5 font-serif text-lg font-semibold text-white">{name}</h3>

                    <ul className="mt-3.5 space-y-2">
                      {branch.phones.map((phone) => (
                        <li key={phone.tel}>
                          <a
                            href={`tel:${phone.tel}`}
                            className="group/tel inline-flex items-center gap-2 text-sm font-manrope text-[#F8F5EF]/85 transition hover:translate-x-1 hover:text-[#DFC082]"
                          >
                            <Phone className="h-3.5 w-3.5 text-[#C6A15B] transition-transform duration-200 group-hover/tel:rotate-12" />
                            <span>{phone.display}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <motion.a
                    href={getWhatsAppUrl(
                      lang === 'ml'
                        ? `നമസ്കാരം അയിലം ടൂർസ് & ട്രാവൽസ് (${name}), ടൂർ പാക്കേജിനെക്കുറിച്ച് അന്വേഷിക്കാൻ ആഗ്രഹിക്കുന്നു.`
                        : `${WHATSAPP_MESSAGES.general} (Branch: ${branch.name})`,
                      branch.whatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-[#C6A15B]/45 bg-[#0B2B1C] px-4 py-2.5 text-[11px] font-manrope font-semibold uppercase tracking-[0.14em] text-[#DFC082] transition hover:bg-[#C6A15B] hover:text-[#0B2B1C]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{btnText}</span>
                  </motion.a>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Copyright Row + Developer Credit & Back-to-Top Pill */}
        <div className="footer-bottom-bar mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#F8F5EF]/60 lg:flex-row">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <p>© {year} AYILYAM Tours &amp; Travels, Calicut, Kerala. All rights reserved.</p>
            <span className="hidden h-3 w-[1px] bg-white/15 sm:inline-block" />
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5">
              <span className="text-[#F8F5EF]/65 whitespace-nowrap">
                Developed by <span className="font-semibold text-[#DFC082]">Krishnaraj</span>
              </span>
              <span className="inline-flex items-center gap-1.5 shrink-0">
                <motion.a
                  href="https://www.linkedin.com/in/krishna-raj-416676274"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -1.5, scale: 1.03 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  aria-label="Krishnaraj on LinkedIn"
                  className="inline-flex items-center gap-1 rounded-full border border-[#C6A15B]/40 bg-[#082216] px-2.5 py-1 text-[10px] font-manrope font-semibold text-[#DFC082] transition hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#0B2B1C]"
                >
                  <Linkedin className="h-3 w-3" />
                  <span>LinkedIn</span>
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/k.risshh?dmpr=bWR2cWhva2NyZHl1"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -1.5, scale: 1.03 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  aria-label="Krishnaraj on Instagram"
                  className="inline-flex items-center gap-1 rounded-full border border-[#C6A15B]/40 bg-[#082216] px-2.5 py-1 text-[10px] font-manrope font-semibold text-[#DFC082] transition hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#0B2B1C]"
                >
                  <Instagram className="h-3 w-3" />
                  <span>@k.risshh</span>
                </motion.a>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <p className="font-manrope uppercase tracking-[0.16em] text-[#C6A15B]/85">
              {copy.locationsLine}
            </p>

            <motion.button
              type="button"
              onClick={() => onNavigate('hero')}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/40 bg-[#082216] px-3 py-1.5 text-[10px] font-manrope font-semibold uppercase tracking-[0.14em] text-[#DFC082] transition hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#0B2B1C] cursor-pointer"
            >
              <span>{lang === 'ml' ? 'മുകളിലേക്ക്' : 'Top'}</span>
              <motion.span
                animate={prefersReduced ? undefined : { y: [1, -2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowUp className="h-3 w-3" />
              </motion.span>
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};
