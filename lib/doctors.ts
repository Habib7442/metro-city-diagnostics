/**
 * doctors.ts
 * Typed access to lib/doctors.json plus the text used on each doctor's profile
 * page (/doctors/[id]): answer-first summary, meta description and FAQs.
 *
 * Everything is derived from the JSON record (name, designation, qualifications,
 * affiliation, OPD timing, fee), so a profile can never contradict the card on
 * /doctors or the booking form. Do not add claims here that are not in the data.
 */

import doctorsData from '@/lib/doctors.json';
import { SITE, MEDICAL_SPECIALTY_MAP } from '@/lib/seo';
import { formatINR } from '@/lib/utils';

export type DoctorEntry = (typeof doctorsData)[number];
export type DoctorFaq = { question: string; answer: string };

export const doctors: DoctorEntry[] = doctorsData;

export const doctorPath = (id: string) => `/doctors/${id}`;

export function getDoctorById(id: string): DoctorEntry | undefined {
  return doctors.find((d) => d.id === id);
}

/** A visiting clinic (e.g. the IHR OPD) rather than an individual doctor. */
export const isClinic = (entry: DoctorEntry) => !entry.doctor.name.startsWith('Dr.');

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const sentence = (text: string) => {
  const t = text.trim();
  return /[.!?]$/.test(t) ? t : `${t}.`;
};

/** "a" or "an" for the following word (designations here start with a letter, e.g. "ENT"). */
const article = (word: string) => (/^[AEIOU]/i.test(word) ? 'an' : 'a');

const qualifications = (entry: DoctorEntry) => entry.doctor.qualification.join(', ');

/** OPD days and time as a phrase, e.g. "every Monday to Saturday, 2:30 PM to 3:30 PM". */
export const opdTiming = (entry: DoctorEntry) =>
  `${lowerFirst(entry.timing.days)}, ${entry.timing.time}`;

export const feeText = (entry: DoctorEntry) =>
  typeof entry.fees === 'number' ? `₹${formatINR(entry.fees)}` : null;

/** Affiliation worth stating: skipped when it is just this centre. */
export function externalAffiliation(entry: DoctorEntry): string | null {
  const a = entry.doctor.hospital_affiliation?.trim();
  if (!a || /metro-city/i.test(a)) return null;
  return a;
}

/** Booking link: the IHR OPD is pre-registered by phone, everyone else books online. */
export const bookingHref = (entry: DoctorEntry) =>
  isClinic(entry) ? `tel:${SITE.contact.phone}` : `/book?doctor=${entry.id}`;

export function whatsappHref(entry: DoctorEntry) {
  const text = isClinic(entry)
    ? `Hello, I would like to pre-register for the upcoming ${entry.doctor.name} at ${SITE.name}.`
    : `Hello, I would like to book an appointment with ${entry.doctor.name} at ${SITE.name}.`;
  return `https://wa.me/91${entry.contact.whatsapp_number}?text=${encodeURIComponent(text)}`;
}

/** One self-contained, answer-first paragraph for the top of the profile. */
export function getDoctorIntro(entry: DoctorEntry): string {
  const { name, designation } = entry.doctor;
  const fee = feeText(entry);
  const affiliation = externalAffiliation(entry);
  const parts = isClinic(entry)
    ? [
        `${name} holds its ${designation} at ${SITE.name} in Meherpur, Silchar.`,
        `Services: ${qualifications(entry)}.`,
        `OPD: ${opdTiming(entry)}.`,
        entry.timing.appointment_required ? 'Pre-registration is required.' : '',
        fee ? `Consultation fee: ${fee}.` : '',
        `Call ${SITE.contact.phoneDisplay} to book a spot.`,
      ]
    : [
        `${name} (${qualifications(entry)}) is ${article(designation)} ${designation} who sees patients at ${SITE.name} in Meherpur, Silchar.`,
        affiliation ? `Affiliation: ${sentence(affiliation)}` : '',
        `OPD: ${opdTiming(entry)}.`,
        entry.timing.appointment_required ? 'An appointment is required.' : '',
        fee ? `Consultation fee: ${fee}.` : '',
        `Book online or call ${SITE.contact.phoneDisplay}.`,
      ];
  return parts.filter(Boolean).join(' ');
}

const META_DESCRIPTION_MAX = 160;

/** Meta description: who and where first, then whole sentences while they fit. */
export function getDoctorMetaDescription(entry: DoctorEntry): string {
  const fee = feeText(entry);
  const lead = `${entry.doctor.name}, ${entry.doctor.designation} at ${SITE.name}, Silchar.`;
  const candidates = [
    `OPD ${opdTiming(entry)}.`,
    fee ? `Fee ${fee}.` : '',
    isClinic(entry) ? 'Call to pre-register.' : 'Book online.',
  ].filter(Boolean);
  let out = lead;
  for (const c of candidates) {
    if (out.length + 1 + c.length <= META_DESCRIPTION_MAX) out += ` ${c}`;
  }
  return out;
}

/** Four short Q&As built from the doctor's record. */
export function getDoctorFaqs(entry: DoctorEntry): DoctorFaq[] {
  const name = entry.doctor.name;
  const fee = feeText(entry);
  const affiliation = externalAffiliation(entry);
  const where = `${SITE.name}, ${SITE.address.streetAddress}, Silchar`;

  const faqs: DoctorFaq[] = [
    {
      question: `What are the OPD timings for ${name} in Silchar?`,
      answer: `${name} is available at ${where}, ${opdTiming(entry)}.${
        entry.timing.appointment_required
          ? isClinic(entry)
            ? ' Pre-registration is required.'
            : ' An appointment is required.'
          : ''
      }`,
    },
  ];

  if (fee) {
    faqs.push({
      question: `What is the consultation fee for ${name}?`,
      answer: `The consultation fee is ${fee}.`,
    });
  }

  faqs.push({
    question: `How do I book an appointment with ${name}?`,
    answer: isClinic(entry)
      ? `Call or WhatsApp ${SITE.contact.phoneDisplay} to pre-register for the next ${name}.`
      : `Book online at ${SITE.url.replace('https://', '')}${bookingHref(entry)}, or call or WhatsApp ${SITE.contact.phoneDisplay}.`,
  });

  faqs.push(
    isClinic(entry)
      ? {
          question: `What services does ${name} offer?`,
          answer: `${qualifications(entry)}.`,
        }
      : {
          question: `What are ${name}'s qualifications?`,
          answer: `${name} holds ${qualifications(entry)}${
            affiliation ? ` and is affiliated with ${affiliation}` : ''
          }.`,
        },
  );

  return faqs;
}

/** Other consultants in a related specialty, by their primary schema.org specialty. */
export function getRelatedDoctors(entry: DoctorEntry, limit = 4): DoctorEntry[] {
  const key = (e: DoctorEntry) =>
    MEDICAL_SPECIALTY_MAP[e.doctor.specialization]?.[0] ?? e.doctor.specialization;
  const k = key(entry);
  return doctors.filter((d) => d.id !== entry.id && key(d) === k).slice(0, limit);
}
