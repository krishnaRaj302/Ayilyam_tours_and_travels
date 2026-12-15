import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, MessageCircle, ArrowUpRight, Navigation } from 'lucide-react';
import { BRANCH_OFFICES, getWhatsAppUrl } from '../config/contact';
import { UI_COPY, useLanguage } from '../context/LanguageContext';

interface BranchSelectModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  buildMessage: (branchName: string) => string;
}

export const BranchSelectModal: React.FC<BranchSelectModalProps> = ({
  open,
  onClose,
  title,
  subtitle,
  buildMessage,
}) => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].branchModal;
  const [activeMapBranchId, setActiveMapBranchId] = useState<'thiruvambady' | 'balussery'>(
    'balussery'
  );
  const activeMapBranch =
    BRANCH_OFFICES.find((b) => b.id === activeMapBranchId) || BRANCH_OFFICES[1];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2B1C]/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Select Ayilyam Branch Location"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#0B2B1C]/10 bg-[#FAF9F5] p-6 sm:p-8 text-[#171A18] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close location selection"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#0B2B1C]/15 bg-white text-[#0B2B1C] transition hover:bg-[#0B2B1C] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-script text-3xl text-[#C6A15B]">{copy.script}</p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B2B1C]">
              {title || copy.title}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#171A18]/70">
              {subtitle || copy.subtitle}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {BRANCH_OFFICES.map((branch) => {
                const displayName = lang === 'ml' ? branch.nameMl : branch.name;
                const isMapActive = activeMapBranchId === branch.id;
                return (
                  <div
                    key={branch.id}
                    className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 ${
                      isMapActive
                        ? 'border-[#C6A15B] ring-1 ring-[#C6A15B]/45 shadow-md'
                        : 'border-[#0B2B1C]/12 hover:border-[#C6A15B]/70'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[11px] font-manrope font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span>
                            {copy.branchPrefix} {branch.id === 'thiruvambady' ? '01' : '02'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveMapBranchId(branch.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-manrope font-semibold transition cursor-pointer ${
                            isMapActive
                              ? 'bg-[#C6A15B] text-[#0B2B1C]'
                              : 'bg-[#FAF9F5] text-[#0B2B1C]/75 hover:bg-[#EFE7D6]'
                          }`}
                        >
                          <Navigation className="h-2.5 w-2.5" />
                          <span>{lang === 'ml' ? 'മാപ്പ് കാണുക' : 'Road Map'}</span>
                        </button>
                      </div>

                      <h4 className="mt-2 font-serif text-lg font-semibold text-[#0B2B1C]">
                        {displayName}
                      </h4>

                      <div className="mt-3 space-y-1 text-xs font-manrope text-[#171A18]/75">
                        {branch.phones.map((p) => (
                          <p key={p.tel}>{p.display}</p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-2">
                      <a
                        href={getWhatsAppUrl(buildMessage(displayName), branch.whatsappNumber)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="inline-flex items-center justify-between rounded-full bg-[#0B2B1C] px-4 py-2.5 text-[11px] font-manrope font-semibold uppercase tracking-[0.12em] text-[#F8F5EF] transition hover:bg-[#123D29]"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <MessageCircle className="h-3.5 w-3.5 text-[#C6A15B]" />
                          <span>{branch.whatsappDisplay}</span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A15B]" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Branch Road Map Preview + Turn-by-Turn Google Maps Link */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#0B2B1C]/12 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B2B1C]/10 bg-[#F6F4EE] px-4 py-2.5">
                <div className="flex items-center gap-2 text-xs font-manrope font-semibold text-[#0B2B1C]">
                  <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
                  <span>
                    {lang === 'ml' ? activeMapBranch.nameMl : activeMapBranch.name} —{' '}
                    {lang === 'ml' ? 'റോഡ് മാപ്പ്' : 'Road Map'}
                  </span>
                </div>
                <a
                  href={activeMapBranch.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0B2B1C] px-3 py-1 text-[10px] font-manrope font-semibold uppercase tracking-[0.12em] text-[#F8F5EF] transition hover:bg-[#123D29]"
                >
                  <Navigation className="h-3 w-3 text-[#C6A15B]" />
                  <span>{lang === 'ml' ? 'ഗൂഗിൾ മാപ്പിൽ തുറക്കുക' : 'Open Directions'}</span>
                </a>
              </div>
              <div className="h-52 w-full bg-[#EFE7D6]">
                <iframe
                  title={`Road map for ${activeMapBranch.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(activeMapBranch.mapQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
