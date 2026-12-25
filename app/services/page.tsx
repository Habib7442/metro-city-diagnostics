import { Metadata } from 'next';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { services } from '@/lib/content';
import ServicesCatalog from '@/components/ServicesCatalog';
import { buildMetadata, pageSeo } from '@/lib/seo';

// Construct page SEO metadata dynamically
export const metadata: Metadata = buildMetadata(pageSeo.services);

export default async function ServicesPage() {
  // Render per request so the catalogue (which reads ?category / ?q with
  // useSearchParams) is in the server HTML. As a static page it was rendered
  // only in the browser, leaving crawlers no links to the test pages.
  await connection();

  return (
    <div className="bg-[#FAFAFB] py-12 md:py-20 min-h-screen">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-xs uppercase tracking-widest font-extrabold text-gold-600">
            Diagnostics Catalogue
          </span>
          <h1 className="text-4xl font-bold font-display text-navy-900 leading-tight mt-2 sm:text-5xl">
            Our Services & Health Packages
          </h1>
          <p className="text-neutral-500 mt-4 text-sm sm:text-base leading-relaxed">
            Search our extensive list of blood tests, pathology metrics, digital X-rays, pelvic/abdominal ultrasounds, and cardiology screenings. Check prep instructions, test fee details, and book your collection slot online.
          </p>
        </div>

        {/* Client-side Catalog with filters wrapped in Suspense for CSR bailout prevention */}
        <Suspense fallback={<div className="text-center py-12 text-sm text-neutral-400">Loading Diagnostics Catalog...</div>}>
          <ServicesCatalog initialServices={services} />
        </Suspense>
      </div>
    </div>
  );
}
