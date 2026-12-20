/**
 * service-answers.ts
 * Answer-first intro and FAQs for service detail pages (AEO / AI citability).
 *
 * Everything is derived from the service record in lib/content.ts (price,
 * preparation, sample type, turnaround), so the generated text can never
 * contradict the price and prep shown elsewhere on the page. Do not add medical
 * claims here that are not in the data.
 */

import type { Service, ServiceCategory } from '@/lib/content';
import { SITE } from '@/lib/seo';
import { formatINR } from '@/lib/utils';

/** Categories whose samples can be collected at home (confirmed free within Silchar). */
const HOME_COLLECTION_CATEGORIES: ServiceCategory[] = ['blood', 'urine', 'package'];

export type ServiceFaq = { question: string; answer: string };

export function isHomeCollectionAvailable(service: Service) {
  return HOME_COLLECTION_CATEGORIES.includes(service.category);
}

const sentence = (text: string) => {
  const t = text.trim();
  return /[.!?]$/.test(t) ? t : `${t}.`;
};

function priceSentence(service: Service) {
  if (service.price) {
    const regular = service.originalPrice
      ? ` (regular price ₹${formatINR(service.originalPrice)})`
      : '';
    return `The ${service.name} at ${SITE.name}, Silchar costs ₹${formatINR(service.price)}${regular}.`;
  }
  return `The ${service.name} at ${SITE.name}, Silchar is priced on request: call ${SITE.contact.phoneDisplay} for the current fee.`;
}

/** Lowercases the first letter unless the word looks like an acronym (e.g. "MRI"). */
const lowerFirst = (text: string) =>
  /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

function preparationSentence(service: Service) {
  const prep = service.preparation ?? [];
  if (prep.length === 0) return 'No special preparation is needed.';
  const items = prep.map((p, i) => {
    const clean = p.replace(/\.$/, '');
    return i === 0 ? clean : lowerFirst(clean);
  });
  return `Preparation: ${items.join('; ')}.`;
}

function aboutSentence(service: Service) {
  const label = service.category === 'package' ? 'About this package' : 'About this test';
  return `${label}: ${sentence(service.shortDescription)}`;
}

function reportSentence(service: Service) {
  const hours = service.turnaroundHours ?? 24;
  return `Reports are sent on WhatsApp and email within about ${hours} hours, or can be collected in person.`;
}

const hoursText = 'Monday to Saturday, 7:30 AM to 8:30 PM';

/** One self-contained, answer-first paragraph for the top of a service page. */
export function getServiceIntro(service: Service): string {
  const parts = [
    priceSentence(service),
    aboutSentence(service),
    preparationSentence(service),
    service.sampleType ? `Sample: ${service.sampleType}.` : '',
    reportSentence(service),
    isHomeCollectionAvailable(service)
      ? 'Home sample collection is free anywhere in Silchar city.'
      : `Visit our centre in Meherpur, Silchar (${hoursText}) or book online.`,
  ];
  return parts.filter(Boolean).join(' ');
}

/** Longest meta description we emit; search results show about 155–160 characters. */
const META_DESCRIPTION_MAX = 160;

/**
 * Meta description for a service page: price first, then whole sentences
 * (what it is, preparation, report time, collection) while they fit.
 */
export function getServiceMetaDescription(service: Service): string {
  const lead = service.price
    ? `${service.name} in Silchar for ₹${formatINR(service.price)}.`
    : `${service.name} in Silchar at ${SITE.name}.`;
  const firstPrep = service.preparation?.[0];
  const candidates = [
    sentence(service.shortDescription),
    firstPrep ? sentence(firstPrep) : 'No preparation needed.',
    `Reports in about ${service.turnaroundHours ?? 24} hours.`,
    isHomeCollectionAvailable(service)
      ? 'Free home sample collection in Silchar.'
      : `Book online or call ${SITE.contact.phoneDisplay}.`,
  ];
  let out = lead;
  for (const c of candidates) {
    if (out.length + 1 + c.length <= META_DESCRIPTION_MAX) out += ` ${c}`;
  }
  return out;
}

/** Four short Q&As built from the service data. */
export function getServiceFaqs(service: Service): ServiceFaq[] {
  const name = service.name;

  const faqs: ServiceFaq[] = [
    {
      question: `How much does the ${name} cost in Silchar?`,
      answer: service.price
        ? `${priceSentence(service)} You can pay online while booking, or by cash, UPI or card at the centre.`
        : `${priceSentence(service)} You can still book the ${name} online and our team will confirm the fee.`,
    },
    {
      question: `Do I need to fast or prepare for the ${name}?`,
      answer: preparationSentence(service),
    },
    {
      question: `How long does the ${name} report take?`,
      answer: reportSentence(service),
    },
  ];

  if (isHomeCollectionAvailable(service)) {
    faqs.push({
      question: `Is home sample collection available for the ${name}?`,
      answer: `Yes. Home sample collection is free anywhere in Silchar city, ${hoursText}. Book online at ${SITE.url.replace('https://', '')}/book or call ${SITE.contact.phoneDisplay}.`,
    });
  } else {
    faqs.push({
      question: `How do I book the ${name}?`,
      answer: `Book online at ${SITE.url.replace('https://', '')}/book or call ${SITE.contact.phoneDisplay}. ${SITE.name} in Meherpur, Silchar is open ${hoursText}.`,
    });
  }

  return faqs;
}
