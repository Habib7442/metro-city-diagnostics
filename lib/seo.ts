/**
 * seo.ts
 * Centralized SEO config for Metro-City Diagnostics.
 *
 * Usage (Next.js App Router):
 *
 *   // app/layout.tsx
 *   import { defaultMetadata } from '@/lib/seo';
 *   export const metadata = defaultMetadata;
 *
 *   // app/services/page.tsx
 *   import { buildMetadata, pageSeo } from '@/lib/seo';
 *   export const metadata = buildMetadata(pageSeo.services);
 *
 *   // Render JSON-LD anywhere:
 *   import { medicalBusinessJsonLd } from '@/lib/seo';
 *   <script
 *     type="application/ld+json"
 *     dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalBusinessJsonLd) }}
 *   />
 */

import type { Metadata } from 'next';

// ─────────────────────────────────────────────────────────────────────────────
// Site constants
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Metro-City Diagnostics',
  shortName: 'Metro-City',
  legalName: 'Metro-City Diagnostics',
  tagline: 'Diagnostic Centre in Silchar — Trusted Pathology & Radiology Services',
  description:
    'Metro-City Diagnostics is a trusted diagnostic centre in Meherpur, Silchar, serving the Barak Valley with accurate and affordable pathology and radiology services. ' +
    'We offer blood tests, full-body health checkup packages, X-ray, ECG, ultrasound (USG), and home sample collection across Silchar.',
  url: 'https://www.metrocitydiagnostics.com',
  locale: 'en_IN',
  language: 'en-IN',
  defaultOgImage: '/og-image.jpg', // 1200x630
  themeColor: '#0A1F44', // navy.900

  contact: {
    phone: '+91-99573-57278',
    phoneDisplay: '099573 57278',
    phoneTel: 'tel:+919957357278',
    whatsapp: 'https://wa.me/919957357278',
    email: 'metrocitydiagnostics1976@gmail.com',
  },

  address: {
    streetAddress: 'Co-operative, near Vivekananda, Meherpur, Birbal Bazar',
    addressLocality: 'Silchar',
    addressRegion: 'Assam',
    postalCode: '788015',
    addressCountry: 'IN',
  },

  geo: {
    // Exact pin of the verified Google Maps place (see social.googleMaps).
    latitude: 24.8015045,
    longitude: 92.7856508,
  },

  hours: [
    { days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], opens: '07:30', closes: '20:30' },
  ],

  // Single source of truth for the Google rating shown on the site (confirmed by the
  // clinic as 4.9+). Not emitted as schema aggregateRating: self-served ratings on a
  // LocalBusiness's own site are against Google's review-snippet policy.
  ratings: {
    display: '4.9+',
    source: 'Google',
  },

  foundingDate: '2025-01',

  social: {
    facebook: '', // 'https://facebook.com/metrocitydiagnostics'
    instagram: '', // 'https://instagram.com/metrocitydiagnostics'
    googleBusiness: 'https://g.page/r/CQDHJDBocAP2EBM/review',
    googleMaps: 'https://www.google.com/maps/place/Metro-City+Diagnostics/@24.8015045,92.7856508,17z/data=!3m1!4b1!4m6!3m5!1s0x374e4bcc779b118d:0xf60370683024c700!8m2!3d24.8015045!4d92.7856508',
  },
} as const;

/** Homepage <title> and meta description, sized for search results (~60 / ~155 chars). */
export const HOME_TITLE = `${SITE.name} — Diagnostic Centre in Silchar`;
export const HOME_DESCRIPTION =
  'Blood tests, health packages, X-ray, ECG and ultrasound in Meherpur, Silchar. ' +
  'Free home sample collection in Silchar. Open Mon–Sat, 7:30 AM–8:30 PM.';

// ─────────────────────────────────────────────────────────────────────────────
// Default <head> metadata (Next.js Metadata API)
// ─────────────────────────────────────────────────────────────────────────────

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE.name}`,
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE.name,
  generator: 'Next.js',
  keywords: [
    'diagnostic center Silchar',
    'pathology lab Silchar',
    'blood test Silchar',
    'ultrasound Silchar',
    'X-ray Silchar',
    'ECG Silchar',
    'Metro City Diagnostics',
    'Metro-City Diagnostics',
    'diagnostic center Assam',
    'health checkup Silchar',
    'home sample collection Silchar',
    'Birbal Bazar lab',
    'Meherpur diagnostics',
    'Barak Valley diagnostic',
    'MM B2B health packages Silchar',
    'TruHealth Expert checkup Silchar',
    'TruHealth Champ junior package',
    'full body health packages Silchar',
    'affordable health checkups Silchar',
    'B2B medical diagnostics Silchar',
  ],
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  category: 'Health',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: SITE.url,
    languages: {
      'en-IN': SITE.url,
    },
  },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: SITE.defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${SITE.name} — diagnostic center in Silchar, Assam`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [SITE.defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  // The favicon comes from app/favicon.ico (file convention); listing it here too
  // would emit a second <link rel="icon">.
  icons: {
    apple: '/logo.png',
  },
  manifest: '/site.webmanifest',
  verification: {
    google: '', // add Google Search Console verification token
    other: {
      'msvalidate.01': '', // Bing
    },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Per-page SEO config
// ─────────────────────────────────────────────────────────────────────────────

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
};

export const pageSeo = {
  home: {
    title: `${SITE.name} — Diagnostic Center in Silchar`,
    description:
      'Book accurate diagnostic tests in Silchar at Metro-City Diagnostics. ' +
      'Pathology, X-ray, ultrasound, ECG, and full-body health packages with home sample collection.',
    path: '/',
    keywords: ['diagnostic center Silchar', 'pathology lab Silchar', 'blood test Silchar'],
  },
  services: {
    title: 'Services — Pathology, Radiology, ECG & More',
    description:
      'Full catalog of diagnostic services at Metro-City Diagnostics, Silchar: ' +
      'blood tests, ultrasound, X-ray, ECG, ECHO, and health packages.',
    path: '/services',
    keywords: [
      'diagnostic services Silchar',
      'lab tests Silchar',
      'ultrasound Silchar',
      'MM B2B health packages',
      'TruHealth checkup packages',
      'full body checkup packages Silchar',
    ],
  },
  about: {
    title: 'About Us',
    description:
      'Learn about Metro-City Diagnostics — Silchar\'s trusted diagnostic center serving the Barak Valley.',
    path: '/about',
    keywords: ['about Metro City Diagnostics', 'best lab in Silchar'],
  },
  doctors: {
    title: 'Our Doctors & Consultants',
    description:
      'Meet the doctors and consultants at Metro-City Diagnostics, Silchar — experienced pathologists and radiologists.',
    path: '/doctors',
    keywords: ['pathologist Silchar', 'radiologist Silchar', 'diagnostic consultant Silchar'],
  },
  gallery: {
    title: 'Facility Wings & Imaging Suites Gallery',
    description:
      'Explore the state-of-the-art diagnostics laboratories, sonography suites, and imaging rooms at Metro-City Diagnostics, Silchar.',
    path: '/gallery',
    keywords: ['diagnostic center gallery Silchar', 'Metro City Diagnostics photos', 'pathology lab photos Silchar'],
  },
  book: {
    title: 'Book a Test Online',
    description:
      'Book a diagnostic test online at Metro-City Diagnostics in Silchar. ' +
      'Home sample collection available across Silchar.',
    path: '/book',
    keywords: ['book diagnostic test Silchar', 'online lab booking Silchar'],
  },
  contact: {
    title: 'Contact & Location',
    description:
      'Contact Metro-City Diagnostics: Co-operative, near Vivekananda, Meherpur, Birbal Bazar, Silchar, Assam 788015. ' +
      'Phone: 099573 57278.',
    path: '/contact',
    keywords: ['Metro City Diagnostics address', 'diagnostic center Meherpur Silchar'],
  },
  faq: {
    title: 'Frequently Asked Questions',
    description:
      'Answers to common questions about tests, reports, home collection, payment, and timings at Metro-City Diagnostics, Silchar.',
    path: '/faq',
    keywords: ['diagnostic FAQ Silchar', 'lab test questions'],
  },
  reports: {
    title: 'How to Collect Reports',
    description:
      'How to collect diagnostic reports from Metro-City Diagnostics, Silchar — in person, via WhatsApp, or email.',
    path: '/reports',
    keywords: ['diagnostic reports Silchar', 'lab report download'],
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'Privacy policy for Metro-City Diagnostics website.',
    path: '/privacy',
  },
  terms: {
    title: 'Terms of Service',
    description: 'Terms of service for Metro-City Diagnostics website.',
    path: '/terms',
  },
} satisfies Record<string, PageSeo>;

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Build a Next.js Metadata object from a PageSeo entry.
 * Use in `export const metadata = buildMetadata(pageSeo.services)`.
 */
export function buildMetadata(page: PageSeo): Metadata {
  const url = `${SITE.url}${page.path}`;
  const ogImage = page.ogImage ?? SITE.defaultOgImage;

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: SITE.locale,
      url,
      siteName: SITE.name,
      title: page.title,
      description: page.description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [ogImage],
      },
  };
}

/**
 * Generate canonical URL for a path.
 */
export function canonical(path: string): string {
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// JSON-LD structured data
// ─────────────────────────────────────────────────────────────────────────────

const openingHoursSpecification = SITE.hours.map((h) => ({
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: h.days.map(dayCodeToName),
  opens: h.opens,
  closes: h.closes,
}));

function dayCodeToName(code: string): string {
  return {
    Mo: 'Monday',
    Tu: 'Tuesday',
    We: 'Wednesday',
    Th: 'Thursday',
    Fr: 'Friday',
    Sa: 'Saturday',
    Su: 'Sunday',
  }[code] ?? code;
}

/** Used in the homepage <head>. The "primary" entity for the business. */
export const medicalBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'MedicalClinic', 'LocalBusiness', 'MedicalOrganization'],
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: ['Metro City Diagnostics', 'Metrocity Diagnostics'],
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.contact.phone,
  email: SITE.contact.email,
  image: `${SITE.url}${SITE.defaultOgImage}`,
  logo: `${SITE.url}/logo.png`,
  hasMap: SITE.social.googleMaps,
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Card',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.streetAddress,
    addressLocality: SITE.address.addressLocality,
    addressRegion: SITE.address.addressRegion,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.addressCountry,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: SITE.geo.latitude,
    longitude: SITE.geo.longitude,
  },
  openingHoursSpecification,
  foundingDate: SITE.foundingDate,
  sameAs: Object.values(SITE.social).filter(Boolean),
  areaServed: [
    { '@type': 'City', name: 'Silchar' },
    { '@type': 'AdministrativeArea', name: 'Cachar' },
    { '@type': 'AdministrativeArea', name: 'Barak Valley' },
    { '@type': 'State', name: 'Assam' },
  ],
  // Members of the schema.org MedicalSpecialty enumeration.
  medicalSpecialty: [
    'https://schema.org/Pathology',
    'https://schema.org/LaboratoryScience',
    'https://schema.org/Radiography',
    'https://schema.org/Cardiovascular',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: SITE.contact.phone,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi', 'bn', 'as'],
    },
  ],
  availableService: [
    { '@type': 'MedicalTest', name: 'Complete Blood Count (CBC)' },
    { '@type': 'MedicalTest', name: 'Lipid Profile' },
    { '@type': 'MedicalTest', name: 'Thyroid Profile' },
    { '@type': 'MedicalTest', name: 'Liver Function Test' },
    { '@type': 'MedicalTest', name: 'Kidney Function Test' },
    { '@type': 'MedicalTest', name: 'X-Ray' },
    { '@type': 'MedicalTest', name: 'Ultrasound' },
    { '@type': 'MedicalTest', name: 'ECG' },
    { '@type': 'MedicalTest', name: 'Full Body Health Checkup' },
  ],
};

/** WebSite schema with sitelinks search. Drop on root layout. */
export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  inLanguage: SITE.language,
  publisher: { '@id': `${SITE.url}/#organization` },
};

/** Clinic tour video on the homepage (public/assets/business-video.mp4). */
export const clinicVideoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: `Inside ${SITE.name}, Silchar`,
  description:
    'A short silent tour of the Metro-City Diagnostics laboratory in Meherpur, Silchar: automated pathology analysers, sample handling and diagnostic equipment.',
  thumbnailUrl: `${SITE.url}/assets/banner.webp`,
  contentUrl: `${SITE.url}/assets/business-video.mp4`,
  uploadDate: '2026-05-20', // first published on the site
  duration: 'PT19S',
  inLanguage: SITE.language,
  publisher: { '@id': `${SITE.url}/#organization` },
};

/** ImageGallery for /gallery. */
export function imageGalleryJsonLd(images: Array<{ src: string; alt: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: `${SITE.name} facility photos`,
    url: `${SITE.url}/gallery`,
    about: { '@id': `${SITE.url}/#organization` },
    image: images.map((img) => ({
      '@type': 'ImageObject',
      contentUrl: `${SITE.url}${img.src}`,
      caption: img.alt,
    })),
  };
}

/** Breadcrumb helper. */
export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: canonical(item.path),
    })),
  };
}

/** Minimal doctor shape needed for schema (matches lib/doctors.json). */
export type DoctorSchemaInput = {
  id: string;
  doctor: {
    name: string;
    qualification: string[];
    designation: string;
    specialization: string;
    image?: string;
  };
  timing: { days: string; time: string };
};

// Maps our specialization labels to schema.org MedicalSpecialty enumeration members.
// Specialties with no accurate enum member (e.g. Ophthalmology) get none; their
// specialization is still published through knowsAbout.
export const MEDICAL_SPECIALTY_MAP: Record<string, string[]> = {
  Neurosurgery: ['Neurologic', 'Surgical'],
  Urology: ['Urologic'],
  Pulmonology: ['Pulmonary'],
  Cardiology: ['Cardiovascular'],
  'Internal Medicine Specialist': ['PrimaryCare'],
  'General Medicine': ['PrimaryCare'],
  'Medicine & Diabetologist': ['PrimaryCare', 'Endocrine'],
  'Obstetrics & Gynecology': ['Obstetric', 'Gynecologic'],
  'ENT Head & Neck Surgeon': ['Otolaryngologic', 'Surgical'],
  'ENT (Ear, Nose & Throat)': ['Otolaryngologic'],
  Paediatrics: ['Pediatric'],
  Psychiatry: ['Psychiatric'],
  Orthopedics: ['Musculoskeletal'],
  'General & Laparoscopic Surgery': ['Surgical'],
  'Superspeciality in Reproductive Medicine': ['Gynecologic'],
  'Oral & Maxillofacial Surgery': ['Dentistry', 'Surgical'],
};

/** Canonical profile URL and schema @id for a consultant. */
export const doctorUrl = (id: string) => `${SITE.url}/doctors/${id}`;
export const doctorSchemaId = (id: string) => `${doctorUrl(id)}#physician`;

/**
 * One consultant as schema.org. Individual doctors are IndividualPhysician; a
 * visiting clinic (no "Dr." prefix, e.g. the IHR OPD) is a MedicalClinic.
 * The @id is shared by the /doctors list and the profile page so search
 * engines merge them into one entity.
 */
function doctorNode(entry: DoctorSchemaInput) {
  const isPerson = entry.doctor.name.startsWith('Dr.');
  const specialties = MEDICAL_SPECIALTY_MAP[entry.doctor.specialization] ?? [];
  return {
    '@type': isPerson ? 'IndividualPhysician' : 'MedicalClinic',
    '@id': doctorSchemaId(entry.id),
    url: doctorUrl(entry.id),
    name: entry.doctor.name,
    description: `${entry.doctor.designation} (${entry.doctor.qualification.join(', ')}). OPD: ${entry.timing.days}, ${entry.timing.time}, at ${SITE.name}, Meherpur, Silchar.`,
    knowsAbout: entry.doctor.specialization,
    ...(specialties.length > 0 && {
      medicalSpecialty: specialties.map((s) => `https://schema.org/${s}`),
    }),
    ...(entry.doctor.image && { image: `${SITE.url}${entry.doctor.image}` }),
    ...(isPerson && { practicesAt: { '@id': `${SITE.url}/#organization` } }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.addressLocality,
      addressRegion: SITE.address.addressRegion,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.addressCountry,
    },
    telephone: SITE.contact.phone,
  };
}

/** ItemList of the consultants on /doctors; each item links to its profile page. */
export function doctorsJsonLd(doctors: DoctorSchemaInput[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Specialist doctors at ${SITE.name}, Silchar`,
    numberOfItems: doctors.length,
    itemListElement: doctors.map((entry, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: doctorNode(entry),
    })),
  };
}

/** A single consultant, for the /doctors/[id] profile page. */
export function doctorJsonLd(entry: DoctorSchemaInput) {
  return { '@context': 'https://schema.org', ...doctorNode(entry) };
}

/** FAQPage helper — pass to the /faq page. */
export function faqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** MedicalTest schema for service detail pages. */
export function medicalTestJsonLd(test: {
  name: string;
  description: string;
  price?: number;
  sampleType?: string;
  preparation?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalTest',
    name: test.name,
    // Sample type and preparation are folded into the description: schema.org has no
    // MedicalTest property for them (usedToDiagnose expects a condition, and
    // preparation belongs to MedicalProcedure).
    description: [
      test.description,
      test.sampleType && `Sample type: ${test.sampleType}.`,
      test.preparation && `Preparation: ${test.preparation}.`,
    ]
      .filter(Boolean)
      .join(' '),
    ...(test.price && {
      offers: {
        '@type': 'Offer',
        price: test.price,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
      },
    }),
    provider: { '@id': `${SITE.url}/#organization` },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Inline helper for rendering JSON-LD in React
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns props you can spread onto a <script> tag.
 *
 *   <script {...jsonLdProps(medicalBusinessJsonLd)} />
 */
export function jsonLdProps(data: unknown) {
  return {
    type: 'application/ld+json',
    dangerouslySetInnerHTML: { __html: JSON.stringify(data) },
  } as const;
}
