import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Award, Building2, Clock, MapPin, Phone, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FaqSection from '@/components/FaqSection';
import { SITE, buildMetadata, jsonLdProps, doctorJsonLd, breadcrumbJsonLd } from '@/lib/seo';
import {
  doctors,
  doctorPath,
  getDoctorById,
  isClinic,
  feeText,
  externalAffiliation,
  bookingHref,
  whatsappHref,
  getDoctorIntro,
  getDoctorMetaDescription,
  getDoctorFaqs,
  getRelatedDoctors,
} from '@/lib/doctors';

type Props = {
  params: Promise<{ slug: string }>;
};

// Only the consultants in doctors.json have profiles; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getDoctorById(slug);
  if (!entry) return {};

  const { name, designation, specialization } = entry.doctor;
  return buildMetadata({
    title: `${name} — ${designation} in Silchar`,
    description: getDoctorMetaDescription(entry),
    path: doctorPath(entry.id),
    keywords: [
      name,
      `${designation} Silchar`,
      `${specialization} doctor Silchar`,
      'doctor appointment Silchar',
    ],
  });
}

const initials = (name: string) =>
  name
    .split(' ')
    .filter((n) => n !== 'Dr.')
    .map((n) => n[0])
    .join('')
    .slice(0, 3);

export default async function DoctorProfilePage({ params }: Props) {
  const { slug } = await params;
  const entry = getDoctorById(slug);
  if (!entry) notFound();

  const { doctor } = entry;
  const clinic = isClinic(entry);
  const fee = feeText(entry);
  const affiliation = externalAffiliation(entry);
  const related = getRelatedDoctors(entry);

  return (
    <div className="bg-[#FAFAFB] py-12 md:py-20 min-h-screen">
      <script {...jsonLdProps(doctorJsonLd(entry))} />
      <script
        {...jsonLdProps(
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Doctors', path: '/doctors' },
            { name: doctor.name, path: doctorPath(entry.id) },
          ]),
        )}
      />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            id="doctor-back-link"
            href="/doctors"
            className="inline-flex items-center text-xs font-bold text-neutral-500 hover:text-navy-950 transition-colors uppercase tracking-wider group"
          >
            <ArrowLeft className="h-4 w-4 mr-1.5 transform group-hover:-translate-x-0.5 transition-transform" />
            All Doctors &amp; Consultants
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: profile */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-lg border border-neutral-200 p-6 md:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                {doctor.image ? (
                  <div className="relative h-28 w-28 rounded-full overflow-hidden border border-neutral-200 flex-shrink-0">
                    <Image
                      src={doctor.image}
                      alt={`${doctor.name}, ${doctor.designation}`}
                      fill
                      sizes="112px"
                      priority
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-28 w-28 rounded-full bg-navy-950 flex items-center justify-center text-white font-display text-3xl font-bold flex-shrink-0">
                    {initials(doctor.name)}
                  </div>
                )}
                <div>
                  <span className="inline-block bg-navy-50 text-navy-900 text-xs font-extrabold px-3 py-1 rounded uppercase tracking-wider mb-3">
                    {doctor.specialization}
                  </span>
                  <h1 className="text-3xl font-bold font-display text-navy-900 leading-tight sm:text-4xl">
                    {doctor.name}
                  </h1>
                  <p className="text-sm font-semibold text-gold-700 tracking-wider uppercase mt-2">
                    {doctor.designation}
                  </p>
                </div>
              </div>

              {/* Answer-first summary built only from this doctor's record */}
              <p
                id="doctor-summary"
                className="text-neutral-800 mt-6 text-base sm:text-lg leading-relaxed"
              >
                {getDoctorIntro(entry)}
              </p>

              {entry.description?.english && (
                <p className="text-neutral-600 mt-4 text-sm sm:text-base leading-relaxed italic">
                  &ldquo;{entry.description.english}&rdquo;
                </p>
              )}
            </div>

            {/* Credentials */}
            <div className="bg-white rounded-lg border border-neutral-200 p-6 md:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-navy-950 mb-5">
                {clinic ? 'Services' : 'Qualifications & Experience'}
              </h2>
              <dl className="space-y-5">
                <div className="flex gap-3">
                  <Award className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
                      {clinic ? 'Services offered' : 'Qualifications'}
                    </dt>
                    <dd className="text-sm font-semibold text-navy-900 mt-1">
                      {doctor.qualification.join(', ')}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <UserCheck className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
                      Specialization
                    </dt>
                    <dd className="text-sm font-semibold text-navy-900 mt-1">
                      {doctor.specialization}
                    </dd>
                  </div>
                </div>
                {affiliation && (
                  <div className="flex gap-3">
                    <Building2 className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
                        Hospital affiliation
                      </dt>
                      <dd className="text-sm font-semibold text-navy-900 mt-1">{affiliation}</dd>
                    </div>
                  </div>
                )}
              </dl>

              {entry.highlights && entry.highlights.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-neutral-200/60">
                  {entry.highlights.map((h) => (
                    <div key={h.title} className="rounded-lg bg-navy-50/60 border border-navy-100/80 p-4">
                      <span className="text-[10px] font-semibold text-neutral-500 block uppercase tracking-wider">
                        {h.title}
                      </span>
                      <span className="text-sm font-bold text-navy-900 block mt-1">{h.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Location */}
            <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm flex items-start gap-4">
              <MapPin className="h-7 w-7 text-gold-500 flex-shrink-0" />
              <div>
                <h2 className="font-bold text-navy-900 text-sm">Where to consult</h2>
                <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                  {SITE.name}, {SITE.address.streetAddress}, {SITE.address.addressLocality},{' '}
                  {SITE.address.addressRegion} {SITE.address.postalCode}.{' '}
                  <Link
                    id="doctor-directions-link"
                    href="/contact"
                    className="font-semibold text-navy-900 underline underline-offset-2 hover:text-gold-700"
                  >
                    Directions
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Right column: fee, timing and booking */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="bg-navy-950 text-white rounded-lg border border-navy-900 p-6 md:p-8 shadow-md">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold block mb-1">
                Consultation Fee
              </span>
              <span className="text-3xl font-black text-white">{fee ?? 'Call for fee'}</span>

              <div className="border-t border-white/10 mt-6 py-5 flex gap-3">
                <Clock className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-neutral-300">
                  <span className="block font-semibold uppercase tracking-wider text-neutral-400 text-[10px]">
                    OPD Timings
                  </span>
                  <span className="block mt-1">{entry.timing.days}</span>
                  <span className="block font-bold text-white text-sm mt-0.5">{entry.timing.time}</span>
                  {entry.timing.appointment_required && (
                    <span className="inline-block mt-2 text-[9px] font-extrabold uppercase bg-gold-100 text-gold-700 px-2 py-0.5 rounded">
                      {clinic ? 'Pre-registration required' : 'Appointment required'}
                    </span>
                  )}
                </div>
              </div>

              <div className="border-t border-white/10 pt-6 space-y-3">
                <Button
                  asChild
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold w-full h-12 rounded transition-all shadow-sm"
                >
                  {clinic ? (
                    <a id="doctor-book-button" href={bookingHref(entry)}>
                      Call to Pre-register
                    </a>
                  ) : (
                    <Link id="doctor-book-button" href={bookingHref(entry)}>
                      Book Appointment
                    </Link>
                  )}
                </Button>
                <a
                  id="doctor-whatsapp-link"
                  href={whatsappHref(entry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded border border-white/10 hover:bg-white/5 py-3 text-xs font-bold text-white tracking-wider uppercase transition-colors"
                >
                  WhatsApp Inquiry
                </a>
                <a
                  id="doctor-call-link"
                  href={`tel:${SITE.contact.phone}`}
                  className="flex items-center justify-center gap-2 rounded border border-white/10 hover:bg-white/5 py-3 text-xs font-bold text-white tracking-wider uppercase transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold-500" />
                  Call: {SITE.contact.phoneDisplay}
                </a>
              </div>
            </div>

            {related.length > 0 && (
              <div className="bg-white rounded-lg border border-neutral-200 p-6 shadow-sm">
                <h2 className="font-bold text-navy-950 text-sm mb-4">Related Specialists</h2>
                <ul className="divide-y divide-neutral-100">
                  {related.map((r) => (
                    <li key={r.id} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        id={`related-doctor-${r.id}`}
                        href={doctorPath(r.id)}
                        className="font-bold text-xs text-navy-900 hover:text-gold-600 transition-colors block leading-tight"
                      >
                        {r.doctor.name}
                      </Link>
                      <span className="block mt-1 text-[11px] text-neutral-500">
                        {r.doctor.designation}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Per-doctor FAQ with FAQPage schema */}
      <div className="mt-16 md:mt-20">
        <FaqSection
          idPrefix="doctor"
          withSchema
          faqs={getDoctorFaqs(entry)}
          title={`${doctor.name}: Common Questions`}
        />
      </div>
    </div>
  );
}
