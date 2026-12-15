// Official AYILYAM Tours & Travels contact details & branch WhatsApp helpers.

export interface BranchOffice {
  id: 'thiruvambady' | 'balussery';
  name: string;
  nameMl: string;
  areaLabel: string;
  areaLabelMl: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  mapQuery: string;
  directionsUrl: string;
  phones: { display: string; tel: string }[];
}

export const BRANCH_OFFICES: BranchOffice[] = [
  {
    id: 'thiruvambady',
    name: 'Thiruvambady & Thambalamanna',
    nameMl: 'തിരുവമ്പാടി & തമ്പലമണ്ണ',
    areaLabel: 'Thiruvambady • Thambalamanna',
    areaLabelMl: 'തിരുവമ്പാടി • തമ്പലമണ്ണ',
    whatsappNumber: '917559828994',
    whatsappDisplay: '+91 75598 28994',
    mapQuery: 'Thiruvambady, Kozhikode, Kerala',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Thiruvambady+Kozhikode+Kerala',
    phones: [
      { display: '+91 75598 28994', tel: '+917559828994' },
      { display: '+91 95440 00925', tel: '+919544000925' },
      { display: '+91 99468 88746', tel: '+919946888746' },
    ],
  },
  {
    id: 'balussery',
    name: 'Balussery',
    nameMl: 'ബാലുശ്ശേരി',
    areaLabel: 'Balussery • Calicut',
    areaLabelMl: 'ബാലുശ്ശേരി • കോഴിക്കോട്',
    whatsappNumber: '919947121238',
    whatsappDisplay: '+91 99471 21238',
    mapQuery: 'Balussery, Kozhikode, Kerala',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Balussery+Kozhikode+Kerala',
    phones: [
      { display: '+91 99471 21238', tel: '+919947121238' },
      { display: '+91 99470 00682', tel: '+919947000682' },
    ],
  },
];

export const COMPANY_INFO = {
  name: 'AYILYAM',
  subtitle: 'Tours & Travels',
  tagline: 'Travel With Comfort, Arrive with Style',
  whatsappNumber: '919947121238',
  primaryPhoneDisplay: '+91 99471 21238',
  secondaryPhoneDisplay: '+91 75598 28994',
  instagramHandle: 'Ayilyam_tours_and_travels',
  instagramUrl: 'https://www.instagram.com/ayilyam_tours_and_travels/',
  locations: ['Balussery', 'Thiruvambady', 'Thambalamanna', 'Calicut'] as const,
  region: 'Calicut, Kerala, India',
};

export const WHATSAPP_MESSAGES = {
  general: 'Hello Ayilyam Tours & Travels, I would like to enquire about your tour package.',
  busBooking: 'Hello Ayilyam Tours & Travels, I would like to enquire about booking a tourist bus.',
  vehicleRental: 'Hello Ayilyam Tours & Travels, I would like to enquire about vehicle rental.',
  customTour: 'Hello Ayilyam Tours & Travels, I would like to plan a custom Kerala or South India tour package.',
};

export function getWhatsAppUrl(
  message: string = WHATSAPP_MESSAGES.general,
  whatsappNumber: string = COMPANY_INFO.whatsappNumber
): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${whatsappNumber}?text=${encoded}`;
}

export function getPackageWhatsAppUrl(destinationTitle: string): string {
  return getWhatsAppUrl(
    `Hello Ayilyam Tours & Travels, I would like to enquire about your ${destinationTitle} tour package.`
  );
}

export function getVehicleWhatsAppUrl(vehicleName: string): string {
  return getWhatsAppUrl(
    `Hello Ayilyam Tours & Travels, I would like to enquire about booking the ${vehicleName} for our upcoming trip.`
  );
}
