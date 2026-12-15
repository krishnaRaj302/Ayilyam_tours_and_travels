import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'ml';

const STORAGE_KEY = 'ayilyam_lang';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'ml' ? 'ml' : 'en';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in private/restricted modes
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'ml' ? 'ml' : 'en';
  }, [lang]);

  const toggleLang = () => setLang(lang === 'en' ? 'ml' : 'en');

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

export const LanguageToggle: React.FC<{
  variant?: 'light' | 'dark';
  className?: string;
}> = ({ variant = 'light', className = '' }) => {
  const { lang, setLang } = useLanguage();

  const containerCls =
    variant === 'dark'
      ? 'border-[#C6A15B]/35 bg-[#082216]/85 text-[#F8F5EF]'
      : 'border-[#0B2B1C]/15 bg-white/90 text-[#171A18]';

  const activeCls = 'bg-[#0B2B1C] text-[#F8F5EF] shadow-xs';
  const activeDarkCls = 'bg-[#C6A15B] text-[#0B2B1C] shadow-xs';

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-full border p-0.5 text-[11px] font-manrope font-semibold backdrop-blur-sm ${containerCls} ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
          lang === 'en'
            ? variant === 'dark'
              ? activeDarkCls
              : activeCls
            : 'opacity-70 hover:opacity-100'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ml')}
        aria-pressed={lang === 'ml'}
        className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
          lang === 'ml'
            ? variant === 'dark'
              ? activeDarkCls
              : activeCls
            : 'opacity-70 hover:opacity-100'
        }`}
      >
        മലയാളം
      </button>
    </div>
  );
};

export const UI_COPY = {
  en: {
    nav: {
      home: 'Home',
      fleet: 'Our Fleet',
      packages: 'Tour Packages',
      booking: 'Bus Booking',
      about: 'About',
      contact: 'Contact',
      bookWhatsapp: 'Book on WhatsApp',
      bookNowWhatsapp: 'Book Now on WhatsApp',
    },
    hero: {
      eyebrow: 'AYILYAM TOURS & TRAVELS',
      line1: 'Travel With',
      line2: 'Comfort,',
      arrive: 'Arrive',
      with: 'with',
      style: 'Style',
      desc: 'Explore breathtaking places with AYILYAM Travel Hub. Comfortable journeys, memorable experiences and tours for every traveler.',
      chatWhatsapp: 'Chat on WhatsApp',
      exploreTrips: 'Explore Our Trips',
      happyTravelers: 'Happy Travelers',
      coachesBadge: '49 & 34 Seater AC Coaches',
      routesBadge: 'Calicut • Wayanad • Munnar',
      keralaAndBeyond: ['Kerala', 'And', 'Beyond'],
      yourNext: 'Your Next',
      journeyAwaits: 'Journey Awaits',
      features: [
        'Premium Travel Buses',
        'Safe & Reliable Journeys',
        'Family & Group Trips',
        'Custom Tour Packages',
      ],
    },
    packages: {
      kicker: 'Curated Tour Packages',
      heading: 'Discover Amazing Packages',
      sub: 'Choose from 1-day getaways, multi-night South India circuits, or pan-India premium tours—click any destination or explore a package below.',
      exploreBtn: 'Explore Package',
    },
    fleet: {
      kicker: 'Signature Coaches & Utility Fleet',
      heading: 'Travel in Comfort with Our Fleet',
      sub: 'A well-maintained fleet for a smooth and enjoyable journey. Click any photo to zoom or watch the bus video tours.',
      viewAll: 'View All Vehicles',
      details: 'Details',
      video: 'Video',
      watchVideo: 'Watch Video',
      bookNow: 'Book Now',
      filterAll: 'All',
      filterBuses: 'Tourist Buses',
      filterCars: 'Traveller & Cars',
      viewFullscreen: 'View Fullscreen',
    },
    why: {
      script: 'The Ayilyam Promise',
      heading: 'Your Perfect Travel Partner',
      sub: 'At Ayilyam, we go beyond travel. We create memories, one journey at a time.',
      photoTag: 'Rooted in Kozhikode',
      photoHeading: 'Across Kerala’s Green Heartlands',
    },
    testimonials: {
      script: 'Moments on the Road',
      heading: 'Travel Gallery',
    },
    builder: {
      script: 'Tailor-Made Itineraries',
      heading: 'Custom Tour Packages',
      sub: 'Configure your custom itinerary and enter your trip details below to get an instant quote on WhatsApp.',
      step1: 'Destinations',
      destPlaceholder: 'Enter Destinations (e.g., Ooty, Coorg, Mysore)',
      addBtn: 'Add',
      addMoreBtn: 'Add More',
      step2: 'Trip Type, Vehicle & Coach Add-Ons',
      tripTypeLabel: 'Trip Type',
      tripTypes: {
        round: 'Round Trip',
        oneWay: 'One-Way Drop',
        multiDay: 'Multi-Day Package',
      },
      vehicleLabel: 'Choose Your Vehicle',
      recommendedFor: 'Recommended for',
      paxShort: 'pax',
      capacityWarnPrefix: 'holds up to',
      capacityWarnMiddle: 'passengers, but you entered',
      switchTo: 'Switch to',
      addonsLabel: 'Coach Preferences & Add-Ons',
      addons: {
        ac: 'AC Coach',
        nonAc: 'Non-AC',
        dj: 'DJ / Party Lights',
        carrier: 'Carrier / Extra Luggage',
      },
      step3Date: 'Start Date',
      step3Duration: 'Trip Duration (Days)',
      daySingular: 'Day',
      dayPlural: 'Days',
      step3Passengers: 'Passengers',
      step4: 'Pickup, Drop-off & Notes',
      pickupLabel: 'Pickup Location',
      pickupPlaceholder: 'Enter pickup point, e.g., Balussery, Kerala',
      dropoffLabel: 'Drop-off Location',
      dropoffPlaceholder: 'Enter destination/drop-off point',
      notesLabel: 'Special Requirements / Notes',
      notesPlaceholder: 'Any extra requests, luggage, stopovers, etc.',
      step5: 'Your Contact Info',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      whatsappLabel: 'WhatsApp Number',
      whatsappPlaceholder: 'Enter WhatsApp number with country code',
      summary: {
        kicker: 'Your Custom Itinerary',
        title: 'Ayilyam Bespoke Tour',
        destinations: 'Destinations',
        tripType: 'Trip Type',
        vehicle: 'Vehicle',
        addons: 'Coach Add-Ons',
        duration: 'Duration',
        startDate: 'Start Date',
        pickup: 'Pickup',
        dropoff: 'Drop-off',
        passengers: 'Passengers',
        customerName: 'Customer Name',
        sendWhatsapp: 'Send Enquiry on WhatsApp',
        copyQuote: 'Copy Quote Details',
        copied: 'Copied!',
        downloadCard: 'Download Itinerary Card',
        downloading: 'Saving...',
      },
    },
    branchModal: {
      script: 'Choose Your Branch',
      title: 'Select Location for WhatsApp Quote',
      subtitle: 'Pick the Ayilyam office closest to your trip departure to send your itinerary directly on WhatsApp.',
      branchPrefix: 'Branch',
    },
    footer: {
      desc: 'Calicut’s trusted fleet for 49 & 34 seater tourist coaches, Tempo Travellers, Jeeps, Cruisers, and curated South India tours.',
      navTitle: 'Navigation',
      whatsappThiruvambady: 'WhatsApp Thiruvambady',
      whatsappBalussery: 'WhatsApp Balussery',
      locationsLine: 'Balussery • Thiruvambady • Thambalamanna • Calicut',
    },
  },
  ml: {
    nav: {
      home: 'ഹോം',
      fleet: 'ഞങ്ങളുടെ വാഹനങ്ങൾ',
      packages: 'ടൂർ പാക്കേജുകൾ',
      booking: 'ബസ് ബുക്കിംഗ്',
      about: 'ഞങ്ങളെക്കുറിച്ച്',
      contact: 'ബന്ധപ്പെടുക',
      bookWhatsapp: 'വാട്‌സ്ആപ്പ് ബുക്കിംഗ്',
      bookNowWhatsapp: 'വാട്‌സ്ആപ്പിൽ ബുക്ക് ചെയ്യുക',
    },
    hero: {
      eyebrow: 'അയിലം ടൂർസ് & ട്രാവൽസ്',
      line1: 'സുഖയാത്രയോടെ',
      line2: 'സഞ്ചരിക്കൂ,',
      arrive: 'മികവോടെ',
      with: 'എത്തൂ',
      style: 'ലക്ഷ്യത്തിലേക്ക്',
      desc: 'അയിലം ട്രാവൽ ഹബ്ബിനൊപ്പം മനോഹരമായ ഇടങ്ങൾ കാണൂ. കുടുംബ യാത്രകൾക്കും ഗ്രൂപ്പ് ടൂറുകൾക്കും സുരക്ഷിതവും സുഖകരവുമായ യാത്രാനുഭവം.',
      chatWhatsapp: 'വാട്‌സ്ആപ്പിൽ ബന്ധപ്പെടുക',
      exploreTrips: 'ടൂറുകൾ കാണുക',
      happyTravelers: 'സന്തുഷ്ടരായ യാത്രക്കാർ',
      coachesBadge: '49 & 34 സീറ്റർ എസി കോച്ചുകൾ',
      routesBadge: 'കോഴിക്കോട് • വയനാട് • മൂന്നാർ',
      keralaAndBeyond: ['കേരളവും', 'പുറം', 'യാത്രകളും'],
      yourNext: 'അടുത്ത യാത്ര',
      journeyAwaits: 'കാത്തിരിക്കുന്നു',
      features: [
        'പ്രീമിയം ടൂറിസ്റ്റ് ബസുകൾ',
        'സുരക്ഷിതമായ യാത്രകൾ',
        'കുടുംബ & ഗ്രൂപ്പ് ടൂറുകൾ',
        'കസ്റ്റം ടൂർ പാക്കേജുകൾ',
      ],
    },
    packages: {
      kicker: 'തിരഞ്ഞെടുത്ത ടൂർ പാക്കേജുകൾ',
      heading: 'മികച്ച യാത്രാ പാക്കേജുകൾ',
      sub: 'ഏകദിന യാത്രകൾ, ദക്ഷിണേന്ത്യൻ ടൂറുകൾ, ഇന്ത്യയിലുടനീളമുള്ള പ്രീമിയം പാക്കേജുകൾ എന്നിവയിൽ നിന്നും തിരഞ്ഞെടുക്കൂ.',
      exploreBtn: 'പാക്കേജ് കാണുക',
    },
    fleet: {
      kicker: 'മികച്ച കോച്ചുകളും വാഹനങ്ങളും',
      heading: 'ഞങ്ങളുടെ വാഹന ശേഖരം',
      sub: 'സുഖകരവും സുരക്ഷിതവുമായ യാത്രയ്ക്കായി മികച്ച വാഹനങ്ങൾ. ഫോട്ടോ സൂം ചെയ്യാനോ വീഡിയോ കാണാനോ ക്ലിക്ക് ചെയ്യുക.',
      viewAll: 'എല്ലാ വാഹനങ്ങളും കാണുക',
      details: 'വിവരങ്ങൾ',
      video: 'വീഡിയോ',
      watchVideo: 'വീഡിയോ കാണുക',
      bookNow: 'ബുക്ക് ചെയ്യുക',
      filterAll: 'എല്ലാം',
      filterBuses: 'ടൂറിസ്റ്റ് ബസുകൾ',
      filterCars: 'ട്രാവലർ & കാറുകൾ',
      viewFullscreen: 'വലുതായി കാണുക',
    },
    why: {
      script: 'അയിലം ഉറപ്പ്',
      heading: 'നിങ്ങളുടെ വിശ്വസ്ത യാത്രാ പങ്കാളി',
      sub: 'അയിലത്തിൽ ഞങ്ങൾ യാത്രയ്ക്കപ്പുറം മറക്കാനാവാത്ത ഓർമ്മകൾ സമ്മാനിക്കുന്നു.',
      photoTag: 'കോഴിക്കോടിന്റെ വിശ്വാസം',
      photoHeading: 'കേരളത്തിന്റെ പച്ചപ്പിലൂടെയുള്ള യാത്രകൾ',
    },
    testimonials: {
      script: 'യാത്രയിലെ മനോഹര നിമിഷങ്ങൾ',
      heading: 'യാത്രാ ഗാലറി',
    },
    builder: {
      script: 'നിങ്ങൾക്കായി ഒരുക്കിയ യാത്രകൾ',
      heading: 'കസ്റ്റം ടൂർ പാക്കേജുകൾ',
      sub: 'നിങ്ങളുടെ യാത്രാ വിവരങ്ങൾ താഴെ നൽകി വാട്‌സ്ആപ്പിൽ ഉടൻ തന്നെ നിരക്കുകൾ അറിയുക.',
      step1: 'ലക്ഷ്യസ്ഥാനങ്ങൾ',
      destPlaceholder: 'സ്ഥലങ്ങൾ നൽകുക (ഉദാ: ഊട്ടി, കൂർഗ്, മൈസൂർ)',
      addBtn: 'ചേർക്കുക',
      addMoreBtn: 'കൂടുതൽ ചേർക്കുക',
      step2: 'യാത്രാ രീതി, വാഹനം & സൗകര്യങ്ങൾ',
      tripTypeLabel: 'യാത്രാ രീതി',
      tripTypes: {
        round: 'റൗണ്ട് ട്രിപ്പ്',
        oneWay: 'വൺ-വേ ഡ്രോപ്പ്',
        multiDay: 'മൾട്ടി-ഡേ പാക്കേജ്',
      },
      vehicleLabel: 'വാഹനം തിരഞ്ഞെടുക്കുക',
      recommendedFor: 'അനുയോജ്യം:',
      paxShort: 'പേർ',
      capacityWarnPrefix: 'പരമാവധി',
      capacityWarnMiddle: 'പേർക്ക് മാത്രമേ ഇരിക്കാനാകൂ (നൽകിയത്:',
      switchTo: 'മാറ്റുക:',
      addonsLabel: 'കോച്ച് സൗകര്യങ്ങൾ',
      addons: {
        ac: 'എസി കോച്ച്',
        nonAc: 'നോൺ-എസി',
        dj: 'ഡിജെ / പാർട്ടി ലൈറ്റ്സ്',
        carrier: 'കാരിയർ / അധിക ലഗേജ്',
      },
      step3Date: 'യാത്ര തുടങ്ങുന്ന തീയതി',
      step3Duration: 'യാത്രാ ദിവസങ്ങൾ',
      daySingular: 'ദിവസം',
      dayPlural: 'ദിവസങ്ങൾ',
      step3Passengers: 'യാത്രക്കാരുടെ എണ്ണം',
      step4: 'പിക്കപ്പ്, ഡ്രോപ്പ്-ഓഫ് & കുറിപ്പുകൾ',
      pickupLabel: 'പിക്കപ്പ് സ്ഥലം',
      pickupPlaceholder: 'പിക്കപ്പ് സ്ഥലം നൽകുക (ഉദാ: ബാലുശ്ശേരി, കോഴിക്കോട്)',
      dropoffLabel: 'ഡ്രോപ്പ്-ഓഫ് സ്ഥലം',
      dropoffPlaceholder: 'എത്തിച്ചേരേണ്ട സ്ഥലം നൽകുക',
      notesLabel: 'പ്രത്യേക ആവശ്യങ്ങൾ / കുറിപ്പുകൾ',
      notesPlaceholder: 'അധിക ലഗേജ്, ഇടത്താവളങ്ങൾ തുടങ്ങിയവ',
      step5: 'നിങ്ങളുടെ ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ',
      nameLabel: 'പേര്',
      namePlaceholder: 'നിങ്ങളുടെ പേര് നൽകുക',
      whatsappLabel: 'വാട്‌സ്ആപ്പ് നമ്പർ',
      whatsappPlaceholder: 'കൺട്രി കോഡ് ഉൾപ്പെടെ വാട്‌സ്ആപ്പ് നമ്പർ',
      summary: {
        kicker: 'നിങ്ങളുടെ യാത്രാ പ്ലാൻ',
        title: 'അയിലം കസ്റ്റം ടൂർ',
        destinations: 'സ്ഥലങ്ങൾ',
        tripType: 'യാത്രാ രീതി',
        vehicle: 'വാഹനം',
        addons: 'സൗകര്യങ്ങൾ',
        duration: 'ദൈർഘ്യം',
        startDate: 'തീയതി',
        pickup: 'പിക്കപ്പ്',
        dropoff: 'ഡ്രോപ്പ്-ഓഫ്',
        passengers: 'യാത്രക്കാർ',
        customerName: 'പേര്',
        sendWhatsapp: 'വാട്‌സ്ആപ്പിൽ അന്വേഷിക്കുക',
        copyQuote: 'വിവരങ്ങൾ കോപ്പി ചെയ്യുക',
        copied: 'കോപ്പി ചെയ്തു!',
        downloadCard: 'കാർഡ് ഡൗൺലോഡ് ചെയ്യുക',
        downloading: 'സേവ് ചെയ്യുന്നു...',
      },
    },
    branchModal: {
      script: 'ബ്രാഞ്ച് തിരഞ്ഞെടുക്കുക',
      title: 'വാട്‌സ്ആപ്പ് ക്വോട്ടിനായി ബ്രാഞ്ച് തിരഞ്ഞെടുക്കൂ',
      subtitle: 'യാത്ര പുറപ്പെടുന്ന സ്ഥലത്തിന് അടുത്തുള്ള അയിലം ഓഫീസ് തിരഞ്ഞെടുത്ത് വാട്‌സ്ആപ്പിൽ അയക്കൂ.',
      branchPrefix: 'ബ്രാഞ്ച്',
    },
    footer: {
      desc: 'കോഴിക്കോട്, ബാലുശ്ശേരി, തിരുവമ്പാടി, തമ്പലമണ്ണ എന്നിവിടങ്ങളിൽ 49 & 34 സീറ്റർ ബസുകൾ, ട്രാവലർ, ജീപ്പ്, ക്രൂയിസർ സേവനങ്ങൾ.',
      navTitle: 'ലിങ്കുകൾ',
      whatsappThiruvambady: 'വാട്‌സ്ആപ്പ് തിരുവമ്പാടി',
      whatsappBalussery: 'വാട്‌സ്ആപ്പ് ബാലുശ്ശേരി',
      locationsLine: 'ബാലുശ്ശേരി • തിരുവമ്പാടി • തമ്പലമണ്ണ • കോഴിക്കോട്',
    },
  },
} as const;
