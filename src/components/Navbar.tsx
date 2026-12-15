import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { AyilyamLogo } from './AyilyamLogo';
import { COMPANY_INFO, WHATSAPP_MESSAGES, getWhatsAppUrl } from '../config/contact';
import { LanguageToggle, UI_COPY, useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].nav;

  const navLinks = [
    { label: copy.home, target: 'hero' },
    { label: copy.fleet, target: 'fleet' },
    { label: copy.packages, target: 'packages' },
    { label: copy.booking, target: 'booking-banner' },
    { label: copy.about, target: 'why-ayilyam' },
    { label: copy.contact, target: 'footer' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(11,43,28,0.08)] border-b border-[#0B2B1C]/8 py-2.5'
            : 'bg-white/70 backdrop-blur-sm border-b border-[#0B2B1C]/5 py-3'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
          {/* Left: Official Uploaded AYILYAM Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            className="focus:outline-none shrink-0"
            aria-label="AYILYAM Tours & Travels Home"
          >
            <AyilyamLogo variant="dark" size="sm" />
          </a>

          {/* Center: Clean Minimal Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Primary Navigation">
            {navLinks.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="group relative py-1 text-[13px] font-manrope font-semibold tracking-wide text-[#171A18]/85 transition-colors hover:text-[#0B2B1C] cursor-pointer whitespace-nowrap"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#C6A15B] transition-all duration-300 ease-out group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right: Language Toggle + Premium WhatsApp Booking CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageToggle className="hidden sm:inline-flex" />

            <motion.a
              href={getWhatsAppUrl(
                lang === 'ml'
                  ? 'നമസ്കാരം അയിലം ടൂർസ് & ട്രാവൽസ്, ടൂറിസ്റ്റ് ബസ് ബുക്കിംഗിനെക്കുറിച്ച് അന്വേഷിക്കാൻ ആഗ്രഹിക്കുന്നു.'
                  : WHATSAPP_MESSAGES.busBooking
              )}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1.5, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0B2B1C] px-4 py-2.5 text-xs font-manrope font-semibold uppercase tracking-[0.1em] text-[#F8F5EF] shadow-md shadow-[#0B2B1C]/15 transition hover:bg-[#123D29]"
            >
              <MessageCircle className="h-4 w-4 text-[#C6A15B]" />
              <span>{copy.bookWhatsapp}</span>
            </motion.a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B2B1C]/15 bg-white/90 text-[#0B2B1C] transition hover:bg-[#0B2B1C] hover:text-white lg:hidden cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[68px] z-40 mx-4 rounded-2xl border border-[#0B2B1C]/10 bg-[#FFFFFF]/98 p-6 shadow-2xl backdrop-blur-lg lg:hidden"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#0B2B1C]/10 pb-3">
              <span className="text-xs font-manrope font-semibold uppercase tracking-[0.16em] text-[#0B2B1C]/65">
                Language / ഭാഷ
              </span>
              <LanguageToggle />
            </div>

            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {navLinks.map((item, idx) => (
                <motion.button
                  key={item.target}
                  type="button"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => handleLinkClick(item.target)}
                  className="flex items-center justify-between border-b border-[#0B2B1C]/8 py-3.5 text-left font-serif text-lg font-medium text-[#0B2B1C] hover:text-[#123D29] cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-manrope uppercase tracking-widest text-[#C6A15B]">0{idx + 1}</span>
                </motion.button>
              ))}
            </nav>

            <div className="mt-5 flex flex-col gap-3">
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.busBooking)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0B2B1C] px-5 py-3.5 text-xs font-manrope font-semibold uppercase tracking-[0.14em] text-[#F8F5EF]"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A15B]" />
                <span>{copy.bookNowWhatsapp}</span>
              </a>
              <a
                href={`tel:${COMPANY_INFO.whatsappNumber}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0B2B1C]/20 px-5 py-3 text-xs font-manrope font-semibold text-[#0B2B1C]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C6A15B]" />
                <span>{COMPANY_INFO.primaryPhoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
