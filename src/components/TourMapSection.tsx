import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BusFront, Compass, MapPin, Clock, Route, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface TourMapSectionProps {
  onSelectDestination: (destinationName: string) => void;
}

interface MapStop {
  id: string;
  name: string;
  nameMl: string;
  coords: [number, number];
  waypoints: [number, number][];
  distance: string;
  duration: string;
  durationMl: string;
  highway: string;
  recommendedBus: string;
  recommendedBusMl: string;
  previewImage: string;
  highlights: string;
  highlightsMl: string;
}

const HUB_COORDS: [number, number] = [11.445, 75.825]; // Balussery / Calicut Hub

const MAP_STOPS: MapStop[] = [
  {
    id: 'wayanad',
    name: 'Wayanad',
    nameMl: 'വയനാട്',
    coords: [11.61, 76.083],
    waypoints: [
      HUB_COORDS,
      [11.414, 75.936],
      [11.486, 76.008],
      [11.512, 76.021],
      [11.552, 76.041],
      [11.61, 76.083],
    ],
    distance: '~74 km',
    duration: '2 hrs 15 mins',
    durationMl: '2 മണിക്കൂർ 15 മിനിറ്റ്',
    highway: 'Thamarassery Churam',
    recommendedBus: '34 Seater / Traveller',
    recommendedBusMl: '34 സീറ്റർ / ട്രാവലർ',
    previewImage: '/images/real/traveller.jpeg',
    highlights: 'Thamarassery Churam • Banasura Dam • Edakkal Caves',
    highlightsMl: 'താമരശ്ശേരി ചുരം • ബാണാസുര ഡാം • എടക്കൽ ഗുഹ',
  },
  {
    id: 'ooty',
    name: 'Ooty',
    nameMl: 'ഊട്ടി',
    coords: [11.41, 76.695],
    waypoints: [
      HUB_COORDS,
      [11.258, 75.78],
      [11.145, 75.961],
      [11.279, 76.225],
      [11.466, 76.418],
      [11.503, 76.492],
      [11.41, 76.695],
    ],
    distance: '~168 km',
    duration: '5 hrs',
    durationMl: '5 മണിക്കൂർ',
    highway: 'Nadugani – Gudalur Ghat',
    recommendedBus: '17 Seater Traveller / 34 Seater',
    recommendedBusMl: '17 സീറ്റർ ട്രാവലർ / 34 സീറ്റർ',
    previewImage: '/images/real/bus-34-beach.jpeg',
    highlights: 'Botanical Garden • Doddabetta Peak • Pykara Lake',
    highlightsMl: 'ബൊട്ടാണിക്കൽ ഗാർഡൻ • ദൊഡ്ഡബെട്ട • പൈക്കര തടാകം',
  },
  {
    id: 'coorg',
    name: 'Coorg',
    nameMl: 'കൂർഗ്',
    coords: [12.424, 75.738],
    waypoints: [
      HUB_COORDS,
      [11.564, 75.755],
      [11.653, 75.757],
      [11.984, 75.676],
      [12.196, 75.804],
      [12.424, 75.738],
    ],
    distance: '~166 km',
    duration: '4 hrs 30 mins',
    durationMl: '4 മണിക്കൂർ 30 മിനിറ്റ്',
    highway: 'Via Iritty / Kutta Ghat',
    recommendedBus: '34 Seater Tourist Bus',
    recommendedBusMl: '34 സീറ്റർ ടൂറിസ്റ്റ് ബസ്',
    previewImage: '/images/real/bus-34-kerala-green.jpeg',
    highlights: 'Abbey Falls • Raja’s Seat • Golden Temple • Dubare',
    highlightsMl: 'ആബി വെള്ളച്ചാട്ടം • രാജാസ് സീറ്റ് • ഗോൾഡൻ ടെമ്പിൾ',
  },
  {
    id: 'mysore',
    name: 'Mysore',
    nameMl: 'മൈസൂർ',
    coords: [12.296, 76.639],
    waypoints: [
      HUB_COORDS,
      [11.414, 75.936],
      [11.61, 76.083],
      [11.664, 76.257],
      [11.807, 76.691],
      [12.296, 76.639],
    ],
    distance: '~204 km',
    duration: '5 hrs 15 mins',
    durationMl: '5 മണിക്കൂർ 15 മിനിറ്റ്',
    highway: 'NH-766 Bandipur Corridor',
    recommendedBus: '49 Seater Flagship Coach',
    recommendedBusMl: '49 സീറ്റർ ഫ്ലാഗ്ഷിപ്പ് ബസ്',
    previewImage: '/images/real/bus-millennium-front.jpeg',
    highlights: 'Mysore Palace • Brindavan Gardens • Chamundi Hills',
    highlightsMl: 'മൈസൂർ കൊട്ടാരം • ബൃന്ദാവൻ ഗാർഡൻ • ചാമുണ്ഡി ഹിൽസ്',
  },
  {
    id: 'munnar',
    name: 'Munnar',
    nameMl: 'മൂന്നാർ',
    coords: [10.089, 77.06],
    waypoints: [
      HUB_COORDS,
      [11.258, 75.78],
      [10.527, 76.214],
      [10.06, 76.628],
      [10.011, 76.952],
      [10.089, 77.06],
    ],
    distance: '~285 km',
    duration: '7 hrs 30 mins',
    durationMl: '7 മണിക്കൂർ 30 മിനിറ്റ്',
    highway: 'Thrissur – Adimali Route',
    recommendedBus: '34 Seater Coach',
    recommendedBusMl: '34 സീറ്റർ കോച്ച്',
    previewImage: '/images/real/fleet-duo-hills.jpeg',
    highlights: 'Eravikulam • Mattupetty Dam • Echo Point • Tea Estates',
    highlightsMl: 'ഇരവികുളം • മാട്ടുപ്പെട്ടി ഡാം • തേയിലത്തോട്ടങ്ങൾ',
  },
  {
    id: 'goa',
    name: 'Goa',
    nameMl: 'ഗോവ',
    coords: [15.491, 73.828],
    waypoints: [
      HUB_COORDS,
      [11.874, 75.37],
      [12.5, 74.99],
      [12.914, 74.856],
      [13.341, 74.742],
      [14.814, 74.129],
      [15.491, 73.828],
    ],
    distance: '~575 km',
    duration: '12 hrs (NH-66)',
    durationMl: '12 മണിക്കൂർ (NH-66)',
    highway: 'NH-66 Coastal Highway',
    recommendedBus: '49 Seater / 34 Seater AC',
    recommendedBusMl: '49 സീറ്റർ / 34 സീറ്റർ എസി',
    previewImage: '/images/real/bus-duo-sunset.jpg',
    highlights: 'Calangute • Baga • Fort Aguada • Dudhsagar',
    highlightsMl: 'കലാംഗുട്ട് • ബാഗ • ഫോർട്ട് അഗ്വാഡ',
  },
];

function interpolatePath(points: [number, number][], t: number): [number, number] {
  if (points.length === 0) return HUB_COORDS;
  if (points.length === 1 || t <= 0) return points[0];
  if (t >= 1) return points[points.length - 1];

  const segments = points.length - 1;
  const scaled = t * segments;
  const idx = Math.min(Math.floor(scaled), segments - 1);
  const localT = scaled - idx;

  const [lat1, lng1] = points[idx];
  const [lat2, lng2] = points[idx + 1];
  return [lat1 + (lat2 - lat1) * localT, lng1 + (lng2 - lng1) * localT];
}

export const TourMapSection: React.FC<TourMapSectionProps> = ({ onSelectDestination }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const pinsLayerRef = useRef<L.LayerGroup | null>(null);
  const busMarkerRef = useRef<L.Marker | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();

  const [activeStopId, setActiveStopId] = useState<string>('wayanad');
  const [autoCycle, setAutoCycle] = useState<boolean>(true);

  const activeStop = MAP_STOPS.find((s) => s.id === activeStopId) || MAP_STOPS[0];

  const handleSelectStop = (id: string) => {
    setAutoCycle(false);
    setActiveStopId(id);
  };

  // Auto-cycle destinations cleanly until user interacts
  useEffect(() => {
    if (prefersReduced || !autoCycle) return;
    const timer = setInterval(() => {
      setActiveStopId((prev) => {
        const idx = MAP_STOPS.findIndex((s) => s.id === prev);
        return MAP_STOPS[(idx + 1) % MAP_STOPS.length].id;
      });
  }, 5200);
  return () => clearInterval(timer);
}, [prefersReduced, autoCycle]);

// GSAP reveal
useEffect(() => {
  if (prefersReduced) return;
  const ctx = gsap.context(() => {
    gsap.fromTo(
      '.tourmap-anim',
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      }
    );
  }, sectionRef);

  return () => ctx.revert();
}, [prefersReduced]);

// Initialize Leaflet Real-World Map once
useEffect(() => {
  if (!mapContainerRef.current || mapInstanceRef.current) return;

  const map = L.map(mapContainerRef.current, {
    center: [11.55, 76.1],
    zoom: 8,
    zoomControl: false,
    scrollWheelZoom: false,
    attributionControl: false,
  });

  // Clean warm CartoDB Voyager real geography tiles (South India roads, coastlines, cities)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    subdomains: 'abcd',
    maxZoom: 18,
  }).addTo(map);

  L.control.zoom({ position: 'bottomright' }).addTo(map);

  routeLayerRef.current = L.layerGroup().addTo(map);
  pinsLayerRef.current = L.layerGroup().addTo(map);

  // Hub origin marker
  const hubIcon = L.divIcon({
    className: 'ayilyam-hub-pin',
    html: `<div style="display:flex;align-items:center;gap:6px;transform:translate(-18px,-14px);">
        <span style="width:16px;height:16px;border-radius:9999px;background:#0B2B1C;border:3px solid #C6A15B;box-shadow:0 0 0 6px rgba(198,161,91,0.28);display:block;"></span>
        <span style="background:#0B2B1C;color:#F8F5EF;font-size:10px;font-weight:700;padding:3px 9px;border-radius:9999px;white-space:nowrap;border:1px solid #C6A15B;box-shadow:0 6px 16px rgba(11,43,28,0.28);">Calicut Hub</span>
      </div>`,
    iconSize: [120, 28],
  });
  L.marker(HUB_COORDS, { icon: hubIcon, interactive: false, zIndexOffset: 500 }).addTo(map);

  // Moving Bus marker along the active route
  const busIcon = L.divIcon({
    className: 'ayilyam-bus-mover',
    html: `<div style="width:28px;height:28px;border-radius:9999px;background:#C6A15B;border:2.5px solid #0B2B1C;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(11,43,28,0.45);transform:translate(-14px,-14px);">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B2B1C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>
      </div>`,
    iconSize: [28, 28],
  });
  busMarkerRef.current = L.marker(HUB_COORDS, {
    icon: busIcon,
    interactive: false,
    zIndexOffset: 900,
  }).addTo(map);

  mapInstanceRef.current = map;

  return () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    map.remove();
    mapInstanceRef.current = null;
  };
}, []);

// Update route lines, pins, camera fly-to, and gliding bus animation when activeStop changes
useEffect(() => {
  const map = mapInstanceRef.current;
  const routeLayer = routeLayerRef.current;
  const pinsLayer = pinsLayerRef.current;
  const busMarker = busMarkerRef.current;
  if (!map || !routeLayer || !pinsLayer || !busMarker) return;

  routeLayer.clearLayers();
  pinsLayer.clearLayers();

  // Faint inactive routes
  MAP_STOPS.forEach((stop) => {
    if (stop.id === activeStop.id) return;
    L.polyline(stop.waypoints, {
      color: '#C6A15B',
      weight: 2,
      opacity: 0.45,
      dashArray: '5 6',
    }).addTo(routeLayer);
  });

  // Active glowing route: gold halo + animated dark-emerald dashed line
  L.polyline(activeStop.waypoints, {
    color: '#C6A15B',
    weight: 8,
    opacity: 0.4,
    lineCap: 'round',
    lineJoin: 'round',
  }).addTo(routeLayer);

  L.polyline(activeStop.waypoints, {
    color: '#0B2B1C',
    weight: 3.5,
    opacity: 0.95,
    dashArray: '8 8',
    className: prefersReduced ? '' : 'ayilyam-route-dash',
  }).addTo(routeLayer);

  // Interactive destination pins
  MAP_STOPS.forEach((stop) => {
    const isActive = stop.id === activeStop.id;
    const label = lang === 'ml' ? stop.nameMl : stop.name;
    const pinIcon = L.divIcon({
      className: 'ayilyam-stop-pin',
      html: `<div style="display:flex;align-items:center;gap:5px;transform:translate(-8px,-12px);cursor:pointer;">
          <span style="width:${isActive ? 15 : 11}px;height:${isActive ? 15 : 11}px;border-radius:9999px;background:${isActive ? '#C6A15B' : '#FFFFFF'};border:2.5px solid #0B2B1C;box-shadow:${isActive ? '0 0 0 6px rgba(198,161,91,0.35)' : '0 2px 8px rgba(0,0,0,0.2)'};display:block;transition:all 0.2s;"></span>
          <span style="background:${isActive ? '#0B2B1C' : 'rgba(255,255,255,0.92)'};color:${isActive ? '#F8F5EF' : '#171A18'};font-size:${isActive ? '11px' : '10px'};font-weight:${isActive ? '700' : '600'};padding:2px 8px;border-radius:9999px;white-space:nowrap;border:1px solid ${isActive ? '#C6A15B' : 'rgba(11,43,28,0.18)'};box-shadow:0 4px 12px rgba(11,43,28,0.14);">${label}</span>
        </div>`,
      iconSize: [110, 26],
    });

    const marker = L.marker(stop.coords, {
      icon: pinIcon,
      zIndexOffset: isActive ? 700 : 300,
    }).addTo(pinsLayer);

    marker.on('click', () => handleSelectStop(stop.id));
  });

  // Smooth camera flyToBounds framing the active route
  const bounds = L.latLngBounds(activeStop.waypoints);
  if (prefersReduced) {
    map.fitBounds(bounds, { padding: [55, 55] });
    busMarker.setLatLng(activeStop.coords);
  } else {
    map.flyToBounds(bounds, { padding: [60, 60], duration: 1.35, easeLinearity: 0.25 });

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    const startTime = performance.now();
    const loopDuration = 3400;

    const animateBus = (now: number) => {
      const elapsed = (now - startTime) % loopDuration;
      const progress = elapsed / loopDuration;
      const pos = interpolatePath(activeStop.waypoints, progress);
      busMarker.setLatLng(pos);
      animFrameRef.current = requestAnimationFrame(animateBus);
    };
    animFrameRef.current = requestAnimationFrame(animateBus);
  }

  return () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
  };
}, [activeStop, lang, prefersReduced]);

return (
  <section
    id="tour-map"
    ref={sectionRef}
    className="relative overflow-hidden bg-[#F6F4EE] py-20 sm:py-24 border-t border-[#0B2B1C]/8"
  >
    <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#C6A15B]/12 blur-3xl" />

    <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      {/* Section Heading */}
      <div className="tourmap-anim flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 font-script text-3xl text-[#C6A15B]">
            <Compass className="h-4 w-4" />
            <span>{lang === 'ml' ? 'തത്സമയ യാത്രാ ഭൂപടം' : 'Live Animated Tour Map'}</span>
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#0B2B1C] sm:text-4xl lg:text-[2.7rem]">
            {lang === 'ml' ? 'ഞങ്ങളുടെ യാത്രാ റൂട്ട് മാപ്പ്' : 'South India Tour Route Map'}
          </h2>
        </div>

        <p className="max-w-md font-sans text-sm leading-relaxed text-[#171A18]/75">
          {lang === 'ml'
          ? 'കോഴിക്കോട്, ബാലുശ്ശേരി എന്നിവിടങ്ങളിൽ നിന്നുള്ള യഥാർത്ഥ ഹൈവേ റൂട്ടുകളും അയിലം ബസ് യാത്രയും ഭൂപടത്തിൽ തത്സമയം കാണൂ.'
              : 'Watch our real South India tour corridors animate across Kerala, Karnataka, Tamil Nadu & Goa departing from our Calicut & Balussery hubs.'}
        </p>
      </div>

      {/* Main 2-Column Real Animated Leaflet Map + Route Card */}
      <div className="tourmap-anim mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* LEFT 7 COLS: Real Interactive Geographic Map Canvas */}
        <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#C6A15B]/55 bg-white p-2 shadow-[0_24px_65px_rgba(11,43,28,0.12)]">
                <div className="relative h-[420px] sm:h-[490px] w-full overflow-hidden rounded-[1.55rem]">
                  <div ref={mapContainerRef} className="h-full w-full z-0" />

                  {/* Floating Map Overlay Pill */}
                  <div className="pointer-events-none absolute top-4 left-4 right-4 z-[400] flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/60 bg-[#F6F4EE]/95 px-3.5 py-1.5 text-[10px] font-manrope font-bold uppercase tracking-[0.14em] text-[#0B2B1C] shadow-md backdrop-blur-md">
                      <span className="h-2 w-2 rounded-full bg-[#0B2B1C]" />
                      <span>
                        {lang === 'ml'
                          ? `സജീവ റൂട്ട്: ${activeStop.nameMl}`
                          : `Active Route: ${activeStop.name}`}
                      </span>
                    </span>

                    <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/45 bg-[#0B2B1C]/90 px-3 py-1.5 text-[10px] font-manrope font-semibold uppercase tracking-[0.14em] text-[#DFC082] shadow-md backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-[#C6A15B]" />
                      <span>{lang === 'ml' ? 'പിന്നിൽ ക്ലിക്ക് ചെയ്യുക' : 'Click any pin to fly'}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 5 COLS: Destination Selector Pills + Route Detail Card */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex flex-wrap gap-2">
                {MAP_STOPS.map((stop) => {
                  const isActive = stop.id === activeStop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => handleSelectStop(stop.id)}
                      className={`relative rounded-full px-4 py-2 text-xs font-manrope font-semibold transition-colors cursor-pointer ${isActive
                        ? 'text-[#F8F5EF]'
                        : 'border border-[#0B2B1C]/15 bg-white text-[#171A18]/80 hover:border-[#C6A15B] hover:text-[#0B2B1C]'
                        }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="tourMapActiveTab"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#0B2B1C]"
                        />
                      )}
                      <span className="relative z-10">
                        {lang === 'ml' ? stop.nameMl : stop.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStop.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="overflow-hidden rounded-3xl border border-[#C6A15B]/45 bg-white shadow-[0_20px_50px_rgba(11,43,28,0.08)]"
                >
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B2B1C]">
                          <img
                            src={activeStop.previewImage}
                            alt={`${activeStop.name} tour with ${activeStop.recommendedBus}`}
                            className="h-full w-full object-cover object-center"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2B1C]/90 via-[#0B2B1C]/20 to-transparent" />
                          <div className="absolute top-3 left-4">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/55 bg-[#0B2B1C]/85 px-3 py-1 text-[10px] font-manrope font-bold uppercase tracking-[0.16em] text-[#DFC082] backdrop-blur-md">
                              <MapPin className="h-3 w-3 text-[#C6A15B]" />
                              <span>
                                {lang === 'ml'
                                  ? `കോഴിക്കോട് → ${activeStop.nameMl}`
                                  : `Calicut → ${activeStop.name}`}
                              </span>
                            </span>
                        </div>
                        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
                          <div>
                            <p className="text-[10px] font-manrope font-semibold uppercase tracking-[0.16em] text-[#DFC082]">
                              {activeStop.highway}
                            </p>
                            <h3 className="font-serif text-2xl font-semibold leading-tight">
                              {lang === 'ml' ? activeStop.nameMl : activeStop.name}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <div className="p-6">
                        <p className="text-xs sm:text-sm leading-relaxed text-[#171A18]/75">
                          {lang === 'ml' ? activeStop.highlightsMl : activeStop.highlights}
                        </p>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                          <div className="rounded-2xl border border-[#0B2B1C]/8 bg-[#FAF9F5] p-3">
                            <div className="flex items-center gap-1.5 text-[10px] font-manrope font-bold uppercase tracking-[0.14em] text-[#8E6F3A]">
                              <Route className="h-3.5 w-3.5 text-[#C6A15B]" />
                              <span>{lang === 'ml' ? 'ദൂരം' : 'Distance'}</span>
                            </div>
                            <p className="mt-1 font-serif text-lg font-bold text-[#0B2B1C]">
                              {activeStop.distance}
                            </p>
                          </div>

                                <div className="rounded-2xl border border-[#0B2B1C]/8 bg-[#FAF9F5] p-3">
                                  <div className="flex items-center gap-1.5 text-[10px] font-manrope font-bold uppercase tracking-[0.14em] text-[#8E6F3A]">
                                    <Clock className="h-3.5 w-3.5 text-[#C6A15B]" />
                                    <span>{lang === 'ml' ? 'സമയം' : 'Travel Time'}</span>
                                  </div>
                                  <p className="mt-1 font-serif text-lg font-bold text-[#0B2B1C]">
                                    {lang === 'ml' ? activeStop.durationMl : activeStop.duration}
                                  </p>
                                </div>
                              </div>

                                  <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#C6A15B]/35 bg-[#FAF7EF] px-4 py-2.5">
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B2B1C] text-[#C6A15B]">
                                      <BusFront className="h-4 w-4" />
                                    </span>
                                    <div className="min-w-0">
                                      <p className="text-[10px] font-manrope font-bold uppercase tracking-[0.14em] text-[#8E6F3A]">
                                        {lang === 'ml' ? 'അനുയോജ്യമായ വാഹനം' : 'Recommended Fleet'}
                                      </p>
                                      <p className="truncate font-serif text-sm font-semibold text-[#0B2B1C]">
                                        {lang === 'ml' ? activeStop.recommendedBusMl : activeStop.recommendedBus}
                                      </p>
                                    </div>
                                  </div>

                                  <motion.button
                                    type="button"
                                    onClick={() => onSelectDestination(activeStop.name)}
                                    whileHover={prefersReduced ? undefined : { y: -2, scale: 1.01 }}
                                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                                    className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B2B1C] px-5 py-3.5 text-xs font-manrope font-bold uppercase tracking-[0.14em] text-[#F8F5EF] shadow-lg transition hover:bg-[#123D29] cursor-pointer"
                                  >
                                    <span>
                                      {lang === 'ml'
                                        ? `${activeStop.nameMl} പാക്കേജ് പ്ലാൻ ചെയ്യുക`
                                        : `Plan ${activeStop.name} Trip`}
                                    </span>
                                    <ArrowRight className="h-4 w-4 text-[#C6A15B] transition-transform duration-300 group-hover:translate-x-1" />
                                  </motion.button>
                                </div>
                              </motion.div>
                            </AnimatePresence>
                          </div>
                        </div>
                      </div>
                    </section>
                    );
};
