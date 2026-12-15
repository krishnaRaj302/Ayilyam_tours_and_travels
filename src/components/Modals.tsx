import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  MapPin,
  Check,
  Users,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Play,
  Image as ImageIcon,
} from 'lucide-react';
import { FLEET_VEHICLES, JOURNEY_REEL_SLIDES } from '../data/ayilyamData';
import { getWhatsAppUrl } from '../config/contact';

export interface LightboxPhoto {
  src: string;
  caption?: string;
}

interface ImageLightboxProps {
  open: boolean;
  photos: string[];
  video?: string;
  initialMode?: 'photos' | 'video';
  initialIndex?: number;
  title?: string;
  subtitle?: string;
  whatsappMessage?: string;
  onClose: () => void;
}

/**
 * Full-screen interactive zoom & video showcase popup for all vehicle/bus media.
 */
export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  open,
  photos,
  video,
  initialMode = 'photos',
  initialIndex = 0,
  title,
  subtitle,
  whatsappMessage,
  onClose,
}) => {
  const [index, setIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [mode, setMode] = useState<'photos' | 'video'>(initialMode);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setIndex(initialIndex);
    setDirection(1);
    setZoomed(false);
    setMode(initialMode === 'video' && video ? 'video' : 'photos');
  }, [initialIndex, initialMode, video, open]);

  const goNext = () => {
    if (photos.length <= 1) return;
    setZoomed(false);
    setDirection(1);
    setIndex((p) => (p + 1) % photos.length);
  };

  const goPrev = () => {
    if (photos.length <= 1) return;
    setZoomed(false);
    setDirection(-1);
    setIndex((p) => (p - 1 + photos.length) % photos.length);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (mode === 'photos' && e.key === 'ArrowRight' && photos.length > 1) {
        goNext();
      }
      if (mode === 'photos' && e.key === 'ArrowLeft' && photos.length > 1) {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, mode, photos.length, onClose]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => {
    if (zoomed || photos.length <= 1) return;
    if (info.offset.x < -50 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: prefersReduced ? 1 : 0,
      x: prefersReduced ? 0 : dir > 0 ? 56 : -56,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      opacity: prefersReduced ? 1 : 0,
      x: prefersReduced ? 0 : dir > 0 ? -56 : 56,
    }),
  };

  if (photos.length === 0 && !video) return null;
  const safeIdx = Math.min(index, Math.max(0, photos.length - 1));
  const currentSrc = photos[safeIdx];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#061810]/95 p-4 sm:p-6 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={title ? `${title} full screen viewer` : 'Media zoom viewer'}
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 text-white"
          >
            <div className="min-w-0">
              {subtitle && (
                <p className="text-[10px] font-manrope font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                  {subtitle}
                </p>
              )}
              {title && (
                <h3 className="truncate font-serif text-lg sm:text-2xl font-semibold text-white">
                  {title}
                </h3>
              )}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {/* Toggle between Photos & Bus Video when video exists */}
              {video && (
                <div className="inline-flex rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setMode('photos')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-manrope font-semibold transition cursor-pointer ${
                      mode === 'photos'
                        ? 'bg-[#C6A15B] text-[#0B2B1C]'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Photos</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setMode('video');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-manrope font-semibold transition cursor-pointer ${
                      mode === 'video'
                        ? 'bg-[#C6A15B] text-[#0B2B1C]'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Video</span>
                  </button>
                </div>
              )}

              {mode === 'photos' && (
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-manrope font-semibold text-white backdrop-blur-md transition hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#0B2B1C] cursor-pointer"
                  aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                  <span className="hidden sm:inline">{zoomed ? 'Reset Zoom' : 'Zoom'}</span>
                </button>
              )}

              {whatsappMessage && (
                <a
                  href={getWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-4 py-2 text-xs font-manrope font-bold uppercase tracking-[0.12em] text-[#0B2B1C] transition hover:bg-[#DFC082]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Book on WhatsApp</span>
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close fullscreen media"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-[#C6A15B] hover:text-[#0B2B1C] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Center Media Stage */}
          <motion.div
            initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="relative my-3 flex flex-1 items-center justify-center overflow-hidden"
          >
            {mode === 'video' && video ? (
              <motion.div
                key={video}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                onClick={(e) => e.stopPropagation()}
                className="relative flex max-h-[75vh] w-full max-w-4xl items-center justify-center overflow-hidden rounded-2xl border border-[#C6A15B]/35 bg-black shadow-2xl"
              >
                <video
                  src={video}
                  poster={currentSrc}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="max-h-[74vh] w-full object-contain"
                />
              </motion.div>
            ) : (
              <>
                {photos.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goPrev();
                    }}
                    aria-label="Previous vehicle image"
                    className="absolute left-2 sm:left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0B2B1C]/80 text-white backdrop-blur-md transition hover:bg-[#C6A15B] hover:text-[#0B2B1C] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}

                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentSrc}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    drag={!zoomed && photos.length > 1 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.22}
                    onDragEnd={handleDragEnd}
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomed((z) => !z);
                    }}
                    className={`relative flex max-h-[74vh] max-w-[90vw] items-center justify-center touch-pan-y ${
                      zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                    }`}
                  >
                    <motion.img
                      src={currentSrc}
                      alt={title || 'Ayilyam Fleet View'}
                      draggable={false}
                      animate={{ scale: zoomed ? 1.55 : 1 }}
                      transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                      className="max-h-[74vh] max-w-[88vw] rounded-2xl object-contain shadow-[0_24px_80px_rgba(0,0,0,0.65)] select-none"
                    />
                  </motion.div>
                </AnimatePresence>

                {photos.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goNext();
                    }}
                    aria-label="Next vehicle image"
                    className="absolute right-2 sm:right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0B2B1C]/80 text-white backdrop-blur-md transition hover:bg-[#C6A15B] hover:text-[#0B2B1C] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                )}
              </>
            )}
          </motion.div>

          {/* Bottom Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-4xl flex-col items-center gap-3"
          >
            <div className="flex flex-wrap items-center justify-center gap-2">
              {photos.map((p, idx) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setMode('photos');
                    setDirection(idx >= safeIdx ? 1 : -1);
                    setIndex(idx);
                  }}
                  aria-label={`View photo ${idx + 1}`}
                  className={`h-12 w-16 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                    mode === 'photos' && idx === safeIdx
                      ? 'border-[#C6A15B] scale-105'
                      : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={p} alt="" className="h-full w-full object-cover" />
                </button>
              ))}

              {video && (
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setMode('video');
                  }}
                  aria-label="Watch bus tour video"
                  className={`relative flex h-12 w-16 items-center justify-center overflow-hidden rounded-lg border-2 bg-[#0B2B1C] transition cursor-pointer ${
                    mode === 'video'
                      ? 'border-[#C6A15B] scale-105'
                      : 'border-white/20 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={currentSrc} alt="" className="h-full w-full object-cover opacity-45" />
                  <span className="absolute flex h-6 w-6 items-center justify-center rounded-full bg-[#C6A15B] text-[#0B2B1C]">
                    <Play className="h-3 w-3 fill-current ml-0.5" />
                  </span>
                </button>
              )}
            </div>

            <p className="text-[11px] font-manrope text-[#F8F5EF]/65">
              {mode === 'video'
                ? 'Official Coach Video Tour'
                : `Click image to ${zoomed ? 'reset' : 'zoom in'} • ${safeIdx + 1} / ${photos.length}`}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface JourneyModalProps {
  open: boolean;
  onClose: () => void;
}

export const JourneyModal: React.FC<JourneyModalProps> = ({ open, onClose }) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setSlideIdx((p) => (p + 1) % JOURNEY_REEL_SLIDES.length);
      if (e.key === 'ArrowLeft')
        setSlideIdx((p) => (p - 1 + JOURNEY_REEL_SLIDES.length) % JOURNEY_REEL_SLIDES.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const timer = setInterval(() => {
      setSlideIdx((p) => (p + 1) % JOURNEY_REEL_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [open]);

  const current = JOURNEY_REEL_SLIDES[slideIdx];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2B1C]/85 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Ayilyam Journey Showcase"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#C6A15B]/35 bg-[#0B2B1C] text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close journey reel"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition hover:bg-[#C6A15B] hover:text-[#0B2B1C] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-[340px] sm:h-[460px] w-full overflow-hidden bg-[#061810]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0.3, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.65 }}
                  className="relative h-full w-full"
                >
                  <img
                    src={current.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                  />
                  <img
                    src={current.image}
                    alt={current.title}
                    className="relative z-10 h-full w-full object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0B2B1C] via-transparent to-black/25" />

              <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-manrope font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{current.location}</span>
                  </div>
                  <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold">
                    {current.title}
                  </h3>
                  <p className="mt-1 max-w-xl text-sm text-[#F8F5EF]/80">{current.caption}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx(
                        (p) => (p - 1 + JOURNEY_REEL_SLIDES.length) % JOURNEY_REEL_SLIDES.length
                      )
                    }
                    aria-label="Previous slide"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white hover:bg-[#C6A15B] hover:text-[#0B2B1C] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((p) => (p + 1) % JOURNEY_REEL_SLIDES.length)}
                    aria-label="Next slide"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white hover:bg-[#C6A15B] hover:text-[#0B2B1C] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#0B2B1C]">
              <div className="flex items-center gap-2">
                {JOURNEY_REEL_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Select slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIdx ? 'w-8 bg-[#C6A15B]' : 'w-2.5 bg-white/25'
                    }`}
                  />
                ))}
              </div>

              <a
                href={getWhatsAppUrl('Hello Ayilyam Tours & Travels, I watched your journey showcase and would like to plan a trip.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-5 py-2.5 text-xs font-manrope font-bold uppercase tracking-[0.14em] text-[#0B2B1C] hover:bg-[#DFC082]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Plan Your Trip on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface FleetModalProps {
  open: boolean;
  initialVehicleId?: string;
  onClose: () => void;
}

export const FleetModal: React.FC<FleetModalProps> = ({ open, initialVehicleId, onClose }) => {
  const [selectedId, setSelectedId] = useState(initialVehicleId || FLEET_VEHICLES[0].id);
  const [activePhoto, setActivePhoto] = useState<string | null>(null);
  const [mediaTab, setMediaTab] = useState<'photo' | 'video'>('photo');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (initialVehicleId) {
      setSelectedId(initialVehicleId);
      setActivePhoto(null);
      setMediaTab('photo');
    }
  }, [initialVehicleId]);

  useEffect(() => {
    if (!open || lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, lightboxOpen, onClose]);

  const active = FLEET_VEHICLES.find((v) => v.id === selectedId) || FLEET_VEHICLES[0];
  const galleryPhotos = active.gallery && active.gallery.length > 0 ? active.gallery : [active.image];
  const activePhotoIndex = activePhoto ? Math.max(0, galleryPhotos.indexOf(activePhoto)) : 0;
  const mainPhoto = galleryPhotos[activePhotoIndex];

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2B1C]/80 p-4 backdrop-blur-md"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Complete Ayilyam Fleet Showcase"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-[#F8F5EF] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#0B2B1C]/10 pb-4">
                <div>
                  <p className="font-script text-2xl text-[#C6A15B]">Ayilyam Fleet Directory</p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B2B1C]">
                    Choose Your Ideal Vehicle
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close fleet modal"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0B2B1C]/15 bg-white text-[#0B2B1C] transition hover:bg-[#0B2B1C] hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Vehicle Selector Tabs */}
              <div className="mt-5 flex flex-wrap gap-2">
                {FLEET_VEHICLES.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(v.id);
                      setActivePhoto(null);
                      setMediaTab('photo');
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-manrope font-semibold uppercase tracking-[0.12em] transition cursor-pointer ${
                      v.id === active.id
                        ? 'bg-[#0B2B1C] text-[#F8F5EF]'
                        : 'border border-[#0B2B1C]/15 bg-white text-[#0B2B1C] hover:border-[#C6A15B]'
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>

              {/* Selected Vehicle Detail */}
              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  {mediaTab === 'video' && active.video ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black shadow-lg">
                      <video
                        key={active.video}
                        src={active.video}
                        poster={mainPhoto}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label="Open video fullscreen"
                        className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#0B2B1C]/85 px-3 py-1.5 text-[11px] font-manrope font-semibold text-[#F8F5EF] backdrop-blur-md transition hover:bg-[#C6A15B] hover:text-[#0B2B1C] cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Full Screen</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#071D13] shadow-lg cursor-zoom-in text-left"
                      aria-label={`Zoom ${active.name} image fullscreen`}
                    >
                      <img
                        src={mainPhoto}
                        alt={active.name}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />

                      <span className="absolute right-3.5 bottom-3.5 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#0B2B1C]/85 px-3.5 py-1.5 text-[11px] font-manrope font-semibold text-[#F8F5EF] shadow-md backdrop-blur-md transition group-hover:bg-[#C6A15B] group-hover:text-[#0B2B1C]">
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Click to Zoom</span>
                      </span>
                    </button>
                  )}

                  {(galleryPhotos.length > 1 || active.video) && (
                    <div className="mt-3 grid grid-cols-5 sm:grid-cols-6 gap-2.5">
                      {galleryPhotos.map((photoSrc, idx) => (
                        <button
                          key={photoSrc}
                          type="button"
                          onClick={() => {
                            setMediaTab('photo');
                            setActivePhoto(photoSrc);
                          }}
                          aria-label={`View ${active.name} photo ${idx + 1}`}
                          className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 bg-[#071D13] transition cursor-pointer ${
                            mediaTab === 'photo' && mainPhoto === photoSrc
                              ? 'border-[#C6A15B] ring-2 ring-[#C6A15B]/35'
                              : 'border-[#0B2B1C]/15 opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={photoSrc}
                            alt={`${active.name} view ${idx + 1}`}
                            className="h-full w-full object-cover object-center"
                          />
                        </button>
                      ))}

                      {active.video && (
                        <button
                          type="button"
                          onClick={() => setMediaTab('video')}
                          aria-label={`Watch ${active.name} tour video`}
                          className={`relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-xl border-2 bg-[#0B2B1C] text-white transition cursor-pointer ${
                            mediaTab === 'video'
                              ? 'border-[#C6A15B] ring-2 ring-[#C6A15B]/35'
                              : 'border-[#0B2B1C]/15 opacity-85 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={mainPhoto}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover opacity-40"
                          />
                          <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#C6A15B] text-[#0B2B1C] shadow">
                            <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                          </span>
                          <span className="relative z-10 mt-1 text-[9px] font-manrope font-bold uppercase tracking-wider text-white">
                            Video
                          </span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5">
                  <span className="inline-block rounded-full bg-[#C6A15B]/20 px-3 py-1 text-[11px] font-manrope font-bold uppercase tracking-[0.16em] text-[#0B2B1C]">
                    {active.regBadge}
                  </span>
                  <h4 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#0B2B1C]">
                    {active.name}
                  </h4>
                  <div className="mt-2 flex items-center gap-2 text-xs font-manrope font-semibold uppercase tracking-[0.12em] text-[#171A18]/65">
                    <Users className="h-4 w-4 text-[#C6A15B]" />
                    <span>{active.capacity}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#171A18]/80">
                    {active.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {active.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5 text-sm text-[#0B2B1C]">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0B2B1C] text-[#C6A15B]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <a
                      href={getWhatsAppUrl(active.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0B2B1C] px-6 py-4 text-xs font-manrope font-semibold uppercase tracking-[0.14em] text-[#F8F5EF] shadow-lg transition hover:bg-[#123D29]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C6A15B]" />
                      <span>Book {active.name} on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Zoom & Video Popup */}
      <ImageLightbox
        open={lightboxOpen}
        photos={galleryPhotos}
        video={active.video}
        initialMode={mediaTab === 'video' ? 'video' : 'photos'}
        initialIndex={activePhotoIndex}
        title={active.name}
        subtitle={`${active.regBadge} • ${active.capacity}`}
        whatsappMessage={active.whatsappMessage}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
};
