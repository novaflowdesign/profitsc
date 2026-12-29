// Dane firmy w jednym miejscu (NAP musi być identyczne z Profilem Firmy w Google).
// Fakty oznaczone `confirm: true` pochodzą ze starej strony i czekają na potwierdzenie klienta.

export const isProduction = import.meta.env.PUBLIC_TARGET === 'production';

export const company = {
  name: 'Profit S.C.',
  legalName: 'PROFIT S.C. Mirosław Klimek, Robert Kulczyk', // confirm
  tagline: 'Producent mebli',
  foundingYear: 2001, // confirm
  nip: '6282005938', // confirm
  regon: '356314990', // confirm
  street: 'ul. Fabryczna 20g',
  postalCode: '32-500',
  city: 'Chrzanów',
  region: 'małopolskie',
  geo: null as null | { lat: number; lng: number }, // [DO UZUPEŁNIENIA] z Profilu Firmy
  email: 'projektyprofitsc@gmail.com',
  phones: [
    { display: '605 090 322', tel: '+48605090322', label: 'główny' },
    { display: '605 999 919', tel: '+48605999919', label: '' },
    { display: '724 244 242', tel: '+48724244242', label: '' },
  ],
  // Godziny z Profilu Firmy w Google (zrzut z 2026-12-29). Zmiana tutaj = stopka, kontakt i dane dla Google.
  hours: 'pn–pt 7:00–15:00, sob–nd nieczynne' as null | string,
  openingHours: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '15:00' }],
  googleProfile: 'https://share.google/pfDdHW6dVXSJTQdFx',
  googleRating: { value: '4,6', count: 37, asOf: 'grudzień 2026' },
  serviceArea: 'Chrzanów i okolice (ok. 50 km), a przy zleceniach dla firm cała Polska',
};

export const mainPhone = company.phones[0];

export const nav = [
  { label: 'Dla firm', path: '/meble-dla-firm/', all: 'Wszystkie zabudowy dla firm' },
  { label: 'Dom i mieszkanie', path: '/dom-i-mieszkanie/', all: 'Wszystkie zabudowy do domu i mieszkania' },
  { label: 'Realizacje', path: '/realizacje/' },
  { label: 'O firmie', path: '/o-firmie/' },
  { label: 'Kontakt', path: '/kontakt/' },
];

export const servicesBusiness = [
  { label: 'Gabinety stomatologiczne', path: '/meble-do-gabinetu-stomatologicznego/' },
  { label: 'Gabinety lekarskie i przychodnie', path: '/meble-do-gabinetu-lekarskiego/' },
  { label: 'Salony kosmetyczne', path: '/meble-do-salonu-kosmetycznego/' },
  { label: 'Lady recepcyjne', path: '/lady-recepcyjne/' },
  { label: 'Biura', path: '/meble-biurowe-na-wymiar/' },
  { label: 'Hotele, szkoły i urzędy', path: '/meble-hotelowe-i-dla-instytucji/' },
];

export const servicesHome = [
  { label: 'Kuchnie', path: '/kuchnie-na-wymiar/' },
  { label: 'Szafy i garderoby', path: '/szafy-i-garderoby/' },
  { label: 'Meble łazienkowe', path: '/meble-lazienkowe-na-wymiar/' },
];

// Analityka i reklamy (ładowane dopiero po zgodzie, Consent Mode v2). Puste = nic się nie ładuje.
// [DO UZUPEŁNIENIA] identyfikatory od klienta: GA4 „G-…”, Google Ads „AW-…” i etykiety konwersji.
export const analytics = {
  ga4: null as string | null, // np. 'G-XXXXXXXXXX'
  ads: null as string | null, // np. 'AW-123456789'
  conversions: {
    form: null as string | null, // etykieta konwersji „wysłany formularz”, np. 'AbCdEf123'
    phone: null as string | null, // „kliknięcie telefonu”
    email: null as string | null, // „kliknięcie e-maila”
  },
};

/** Baner zgód: aktywny, gdy są identyfikatory Google, a na podglądzie zawsze (do obejrzenia). */
export const consentEnabled = Boolean(analytics.ga4 || analytics.ads) || !isProduction;
