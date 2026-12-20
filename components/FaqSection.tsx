/**
 * FaqSection.tsx
 * Frequently asked questions with matching FAQPage JSON-LD.
 * Uses native <details> so every answer is in the server HTML (readable by AI
 * crawlers) and works without JavaScript. Hidden FAQs are excluded via publishedFaqs.
 */

import { ChevronDown } from 'lucide-react';
import { publishedFaqs } from '@/lib/content';
import { faqJsonLd, jsonLdProps } from '@/lib/seo';

type Props = {
  /** Prefix for element ids, so the section can appear on more than one page. */
  idPrefix: string;
  /** Emit FAQPage schema. Only one page should emit it for the same questions. */
  withSchema?: boolean;
  /** Questions to show. Defaults to the site-wide published FAQs. */
  faqs?: Array<{ question: string; answer: string }>;
  /** Section heading. */
  title?: string;
};

export default function FaqSection({
  idPrefix,
  withSchema = false,
  faqs = publishedFaqs,
  title = 'Frequently Asked Questions',
}: Props) {
  return (
    <section
      aria-labelledby={`${idPrefix}-faq-heading`}
      className="py-20 lg:py-28 bg-neutral-50 border-t border-neutral-100"
    >
      {withSchema && <script {...jsonLdProps(faqJsonLd(faqs))} />}
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest font-bold text-gold-700">
            Patient Questions
          </span>
          <h2
            id={`${idPrefix}-faq-heading`}
            className="text-3xl font-bold font-display text-navy-900 sm:text-4xl mt-2"
          >
            {title}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <details
              key={faq.question}
              className="group rounded-lg border border-neutral-200 bg-white shadow-sm open:shadow-md transition-shadow"
            >
              <summary
                id={`${idPrefix}-faq-${idx}`}
                className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-navy-900 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden"
              >
                <h3 className="text-base">{faq.question}</h3>
                <ChevronDown
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="h-5 w-5 flex-shrink-0 text-navy-500 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-neutral-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
