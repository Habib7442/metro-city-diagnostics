# Progress Tracker

## Current Phase
* **V1 Fully Completed & Deployed**

## Current Goal
* Project master is up-to-date and all requested local SEO, listing, and timing features are completed.

## Completed
* Created [project-overview.md](file:///e:/Web%20Dev/metro-city-diagnostics/context/project-overview.md)
* Created [architecture.md](file:///e:/Web%20Dev/metro-city-diagnostics/context/architecture.md)
* Created [ui-context.md](file:///e:/Web%20Dev/metro-city-diagnostics/context/ui-context.md)
* Created [code-standards.md](file:///e:/Web%20Dev/metro-city-diagnostics/context/code-standards.md)
* Created [ai-workflow-rules.md](file:///e:/Web%20Dev/metro-city-diagnostics/context/ai-workflow-rules.md)
* Migrated configuration assets, content stores, sitemaps, robots, layout styles, and Google Fonts configuration.
* Created responsive [Navbar.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/Navbar.tsx), [Footer.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/Footer.tsx), and mobile [MobileStickyBar.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/MobileStickyBar.tsx) components.
* Implemented the Homepage ([page.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/app/page.tsx)), search-and-filter [ServicesCatalog.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/ServicesCatalog.tsx), `/services` static page, and `/services/[slug]` SSG detail pages.
* Created `/doctors` consultants catalog, `lib/doctors.json` schedule database, `/about` legacy description page, `/contact` interactive timings & feedback page, and `/book` responsive client form interface.
* Generated 16 unique premium webp illustrations for all doctors (4 female, 12 male) and stored them in `public/assets/doctors/`.
* Updated `lib/doctors.json` with the new `/assets/doctors/{id}.webp` paths for seamless page rendering.
* Connected [ContactForm.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/ContactForm.tsx) and [BookingForm.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/BookingForm.tsx) to WhatsApp submissions (`https://wa.me/919957357278`) with formatted templates.
* Embedded the precise Google Maps iframe for Metro-City Diagnostics.
* Synced the new global operating hours (`Monday - Saturday: 7:30 AM - 8:30 PM`, `Sunday: Closed`) across all UI pages, footers, headers, sitemaps, and FAQs.
* Fixed raw double asterisks formatting across pages to render as proper strong HTML tags.
* Resolved horizontal mobile viewport overflows by setting `overflow-x-hidden` on core layout tags.
* Updated the clinic exterior image in the Homepage Hero section with the new premium `.png` asset.
* Reordered the doctor list in [doctors.json](file:///e:/Web%20Dev/metro-city-diagnostics/lib/doctors.json) to match the user's exact customized sorting sequence.
* Removed "Swab Tests", "Plasma Tests", and "Laboratory Services" categories from `lib/labtests.json` (by user), and updated `lib/content.ts` and `components/ServicesCatalog.tsx` to align with these removals.
* Added three new health checkup packages (MM B2B SILVER, MM B2B GOLD, MM B2B PLATINUM) and seven new TruHealth packages (Expert, ProActive, Active, Vital Plus, Vital, Essential, Basic) to the offline CMS database in [content.ts](file:///e:/Web%20Dev/metro-city-diagnostics/lib/content.ts) and mapped them into the unified `services` array to make them searchable, filterable, and bookable under `/services` and `/book`.
* Updated the Services Catalog card UI and details page to display the crossed-out original prices alongside the discounted package prices, showing the highest relative price to highlight maximum savings.
* Redesigned the package cards to present their target organ checkmarks ("Covers: Anemia, Diabetes, Liver, Kidney, Heart, Thyroid") as beautifully formatted grid bullet points using custom Lucide checkmark icons, and listed their specific constituent tests inside high-fidelity capsule badges.
* Removed the "Details" buttons from all service and package catalog cards (both on the Homepage and the Services Catalog), and expanded the "Book Now" buttons to be full-width with an increased tall height of `h-12` (48px) for high-impact visual appeal and direct actionability.
* Applied stunning, dynamic tier-based styling for all 10 packages using a clinical-grade 10-color identity mapping system (Silver, Gold, Platinum, Purple, Teal, Emerald, Rose, Indigo, Amber, Blue) resolving borders, glows, badges, headers, checklists, and buttons.
* Sliced the displayed target organs (slice to 6) and constituent tests (slice to 4) on the Homepage featured cards to prevent visual height deviations and maintain perfect grid symmetry.
* Verified clean typescript compilation (`npx tsc --noEmit`) passes successfully.
* Restored reliable sticky navbar positioning by relocating the `overflow-x-hidden` layout rule from the root `html` and `body` tags to the main content wrapper inside `layout.tsx`, letting the browser track viewport scroll offsets for `position: sticky`.
* Redesigned basic grey and white diagnostic test cards on the Homepage and Services Catalog into beautiful, premium, clinical-grade color themes (Blood -> Rose theme, Urine -> Amber theme, Stool -> Emerald theme, Sputum -> Teal theme, Imaging -> Violet theme) with distinct colored left accents (`border-l-4`), color-coordinated sample badges, custom styled book buttons, and delicate glowing hover rings.
* Corrected styling scope by ensuring package-specific keywords (Silver, Gold, Platinum, and TruHealth tiers) only match when `service.category === 'package'`, eliminating naming conflicts with standard diagnostic tests.
* Integrated three new junior-tier packages (TruHealth Champ 1, TruHealth Champ 2, and TruHealth Champ 3) into the offline CMS content store inside [content.ts](file:///e:/Web%20Dev/metro-city-diagnostics/lib/content.ts), featuring custom parameter lists (35, 46, and 53 parameters) and special high-value pricing.
* Implemented tailored visual styling profiles for the new Champ packages in the catalog and homepage grids: Champ 1 mapped to Cyan/Sky Blue theme, Champ 2 mapped to Teal/Cyan theme, and Champ 3 mapped to Emerald/Green theme.
* Updated mobile sticky bottom bar ([MobileStickyBar.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/MobileStickyBar.tsx)): Replaced the WhatsApp link with a dedicated packages link (`/services?category=package`) styled in Gold with a pulsing red premium HOT badge, and styled the Call Now and Book Test buttons with clinical-grade white backgrounds for elegant contrast.
* Refactored patient review cards inside [page.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/app/page.tsx): Programmed robust string parsing to separate tag attributes (e.g. Accurate testing, Detailed reports, Clean rooms) from actual comments. Displayed parsed attributes as clean pill badges and styled reviews with dynamic color gradient user initials avatars, verified badges, gold star ratings, and quote callouts for a highly premium structured look.
* Cleaned up standard test cards inside [page.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/app/page.tsx) and [ServicesCatalog.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/ServicesCatalog.tsx) to remove the thick colored left-accent borders (`border-l-4`), keeping a clean, simple, and premium look while preserving the fine hued shadows and light border transitions on hover.
* Separated Lab Test booking and specialist Doctor appointment booking into two completely distinct form layouts under a premium dual-tab selector inside [BookingForm.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/BookingForm.tsx).
* Engineered dynamic scheduling logic inside `BookingForm.tsx` that extracts doctor-specific active weekdays from `doctors.json` and projects the next 6 valid calendar dates, factoring in same-day past session cut-off.
* Implemented an interactive calendar slot selector displaying these next 6 dates as premium, accessible clickable cards with robust hover/active indicator systems, and customized WhatsApp submission message structures for both forms.
* Configured specialized doctor consultation fees inside [doctors.json](file:///e:/Web%20Dev/metro-city-diagnostics/lib/doctors.json), setting Dr. Aviraj Sarma to ₹1000, premium consultants (Dr. Sachui Rongmei, Dr. Rohan Nath) to ₹800, and remaining specialists to ₹500.
* Implemented high-impact, bright emerald green consultation fee badges with live pulsing micro-animations inside the homepage and catalog doctor cards, positioned prominently right above doctor qualifications.
* Updated [BookingForm.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/BookingForm.tsx) to integrate the dynamic fees across the booking selector options, active selection review pane, successful booking summary, and compiled WhatsApp confirmation template.
* Configured specific diagnostic test pricing in [labtests.json](file:///e:/Web%20Dev/metro-city-diagnostics/lib/labtests.json) based on user instructions: ECG (Electrocardiogram) to ₹500, BERA to ₹3000, EEG to ₹2000, EMG to ₹5500, and NCV to ₹3000.
* Programmed robust fallback styling rendering in [BookingForm.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/BookingForm.tsx) to show "Price on Call" parentheticals inside dropdown select selectors and the final success summary widget instead of broken undefined values.
* Refactored service details hero sidebar in [/services/[slug]/page.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/app/services/[slug]/page.tsx) to gracefully render "Price on Call" when prices are null/undefined.
* Implemented an elegant emerald-green "Doctors" tab inside the Services Catalog filter bar ([ServicesCatalog.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/ServicesCatalog.tsx)) routing users directly to the specialist consultants `/doctors` catalogue.
* Updated the clinic exterior image in the Homepage Hero section with the new premium `.png` asset (`public/assets/metro-city-diagnostics-exterior.png`).
* Committed and pushed all recent changes (including Doctors tab on Services page and premium Clinic Exterior image) to the remote repository successfully.
* Integrated the new "IHR OPD at Silchar Starting Soon" record into the 4th position of the doctors list (`lib/doctors.json`), mapping services to qualifications and writing the organization name instead of doctor name.
* Generated a high-fidelity minimalist medical logo icon for the IHR OPD at `public/assets/doctors/ihr-opd.png`.
* Programmed advanced card features in `app/doctors/page.tsx` that render multi-column stat highlights (e.g. Since 1980, 50k+ Deliveries) and stylized dual English/Bengali taglines when present.
* Removed the credentials expandable accordion toggle button (`"Show/Hide Credentials & Info"`) from [DoctorCard.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/DoctorCard.tsx), making all consultant/doctor credentials, affiliation records, highlight stats, and descriptions statically and fully visible on page load.
* Restored the Homepage Hero clinic entrance image to its original uncropped format inside [page.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/app/page.tsx), rendering the complete photo in its default 3:2 aspect ratio (`aspect-[3/2]`) with no top/bottom vertical cropping or shifting offsets, and removed the decorative absolute gold border frame.
* Created a highly interactive [DoctorsCatalog.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/DoctorsCatalog.tsx) client component to enable responsive, real-time filtering of doctor cards by specialization (Medicine, Neurosurgery, Surgery, Gynaecology, Orthopedics, ENT, Paediatrics, Urology, Pulmonology, etc.) and direct keyword search. Mapped the main consultants page to use this interactive container.
* Highlighted specializations in both the `/doctors` and homepage doctor cards by enclosing the specialization text inside a highly premium, high-contrast Navy-blue capsule badge (`bg-navy-50 text-navy-900 border-navy-100`) with light shadow styling.
* Redesigned and corrected the "Working Hours" column layout in [Footer.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/Footer.tsx), replacing the unbalanced justify-between gaps with a clean, left-aligned structured layout containing fixed-width day labels and a gorgeous rose-colored "Closed" indicator badge.
* Moved the IHR - Institute of Human Reproduction card to the end of the consultants list in `lib/doctors.json` and updated `DoctorsCatalog.tsx` to render it as a standalone, full-width horizontal card at the bottom of the page on desktop devices, solving row height stretching issues and eliminating empty whitespaces for standard consultants.
* Added new specialist Dr. Rupanjali Deshmukh (Oral & Maxillofacial Surgery) at the end of the consultants list in `lib/doctors.json`, including all credentials and registration details.
* Generated a premium, modern flat vector illustration avatar for Dr. Rupanjali Deshmukh (`/public/assets/doctors/dr-rupanjali-deshmukh.png`) and updated her profile image record in `lib/doctors.json` for proper page rendering.
* Updated the IHR (Institute of Human Reproduction) card in `lib/doctors.json` to reflect its monthly schedule ("Once in a month (3rd Friday of every month)"), ₹1000 consultation fee, "Superspeciality in Reproductive Medicine" specialization, and "Metro-City Diagnostics" hospital affiliation.
* Redesigned and upgraded all primary CTA booking buttons (including "Book Now", "Book Test", "Book Appointment", and submit buttons) across the entire application—specifically in `DoctorCard.tsx`, `page.tsx` (Homepage), `ServicesCatalog.tsx`, `Navbar.tsx`, `BookingForm.tsx`, `ContactForm.tsx`, `app/services/[slug]/page.tsx`, `app/about/page.tsx`, `DoctorsCatalog.tsx`, and `MobileStickyBar.tsx`—transitioning them from a mustard/gold style to a highly premium, vibrant, and accessible clinical-grade bright blue (`bg-blue-600 hover:bg-blue-700`) for high impact and visibility across all resolutions.
* Refreshed the Google Search Console (GSC) OAuth authentication token cache, enabling the local MCP server integrations.
* Diagnosed page indexing failures in the GSC coverage drilldown report and resolved the critical "Discovered - currently not indexed" issue by changing the canonical domain `SITE.url` in [seo.ts](file:///e:/Web%20Dev/metro-city-diagnostics/lib/seo.ts) from non-`www` (`https://metrocitydiagnostics.com`) to the server-redirect destination `www` (`https://www.metrocitydiagnostics.com`), matching the sitemap.xml and HTML canonical headers with live paths.

* Fully completed card vertical column color-alignment styling across both Homepage and Services Catalog, resolving the syntax issues and ensuring that all cards in Column 1 are Cool Slate/Steel Blue theme, Column 2 are Gold/Amber theme, and Column 3 are Sky/Teal theme.
* Resolved invisible slate buttons bug in Column 1 by replacing non-standard `bg-slate-650` with standard Tailwind `bg-slate-700` (which renders beautifully and is fully visible).
* Designed and implemented an ultra-premium, double-layered glassmorphic and gold border frame around the clinic storefront entrance photo in the Homepage Hero section (frosted glass outer border, glowing gold inner border, soft shadows, and a subtle animation).
* Adjusted the storefront photo's vertical focal position to `object-top` inside its Next.js image container. This shifts the storefront sign slightly downward, leaving natural breathing room at the top and completely preventing the clinic phone numbers from being congested or cropped by the rounded border frame.
* Forced perfect geometric corner rounding of the inner storefront image itself by implementing an absolute gold border overlay (`pointer-events-none rounded-xl border-[3px] border-gold-500/90 z-10`) painted directly on top of the image container. Enabled CSS `isolate` on the image container to guarantee bulletproof border-radius corner clipping and prevent subpixel edge leak in Chrome, Safari, and other modern browsers.
* Updated profile details for consultant Dr. A.Z Ahmed Barbhuiya in the doctors database (`lib/doctors.json`), changing his designation and specialization to "Medicine & Diabetologist", adding his "Metro-City Diagnostics" hospital affiliation, and updating his consulting hours to 3:00 PM - 6:00 PM.
* Engineered a smart, interactive expand/collapse system for doctor qualifications inside `components/DoctorCard.tsx`. If a doctor has more than 2 qualifications, it neatly truncates to two lines with a gold "Expand More" button, expanding smoothly on click to show the full list and offering a "Show Less" option.
* Updated profile details in the doctors database (`lib/doctors.json`) for Dr. Rupanjali Deshmukh (changed her hospital affiliation to "Metro-City Diagnostics" and removed her registration number) and Dr. Fakrul Islam Mozumder (updated his designation and specialization to "ENT Head & Neck Surgeon").
* Programmed a high-performance Node.js image compression script inside the workspace, leveraging `sharp` to convert all massive gallery raw PNG files (~9.5 MB) inside `public/assets/gallery/` into high-fidelity WebPs (~850 KB, representing a ~90% compression ratio) for stellar performance and page speed, removing the original PNGs.
* Designed and built a dedicated, highly interactive, and premium Facility Wings Gallery page (`app/gallery/page.tsx` & `components/GalleryCatalog.tsx`). Features an interactive category tab filter, detailed descriptions of each clinical wing (Pathology, Radiology, Sonography, Care), cards with micro-animations, glassmorphic hover overlays, and a gorgeous full-screen modal lightbox view supporting image-to-image sliding navigation and detailed caption panes.
* Integrated the new `/gallery` page into the global sticky Navbar (both desktop and mobile slide-out drawer) and the company Footer navigation systems.
* Verified error-free compilation of the entire codebase.
* Implemented an ultra-premium, full-width continuous infinite horizontal scrolling gallery marquee (left-to-right) on the Homepage Hero section, positioned directly underneath the columns grid. Features larger aspect-ratio thumbnails with glowing gold borders, a slowed-down loop timing of 42s for relaxed readability, an outer glassmorphic container with wider side fade gradients, and interactive hover-pause scaling features.
* Removed the "Other Specialties" category filter on `/doctors` page and added "Eye Surgeon", "Oral & Maxillo Facial Surgeon", and "Neuro Psychiatrist" as three separate, direct filter buttons.
* Updated Dr. Debanjali Das's designation in [doctors.json](file:///e:/Web%20Dev/metro-city-diagnostics/lib/doctors.json) from "Resident Physician" to "Consultant Medicine Specialist".
* Added "ENT Head & Neck Surgeon" to the "ENT" filter specs to ensure Dr. Fakrul Islam Mozumder is correctly filtered under the ENT category.
* Synced all doctor database specializations with their respective categories in [DoctorsCatalog.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/DoctorsCatalog.tsx) by adding "Medicine & Diabetologist" to "Medicine & Diabetology" specs and "Superspeciality in Reproductive Medicine" to "Gynaecology & IVF" specs.
* Renamed the "Neurosurgery" category to "Neurology & Neurosurgery" to match both specializations, and reordered the filter tabs so "Urology" and "Pulmonology" follow right after it.
* Optimized global SEO parameters in [seo.ts](file:///e:/Web%20Dev/metro-city-diagnostics/lib/seo.ts) (tagline, descriptions, keywords) targeting "Diagnostic Centre in Silchar" search queries based on the local SEO audit.
* Injected structured JSON-LD data schemas (`MedicalBusiness` and `WebSite`) inside the root layout's [layout.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/app/layout.tsx) `<head>` tag.
* Upgraded the homepage hero H1 in [page.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/app/page.tsx) to target "Best Diagnostic Centre in Silchar".
* Synced the clinic timing hours card in [page.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/app/page.tsx) to match the global updated hours.
* Configured the Google review-writing link in the global constants and integrated highly visible, highlighted review CTA buttons into the main desktop navbar and mobile navigation drawer.
* Removed the "Need Help? Call Us" phone number display block from the main desktop navbar to declutter layout space.
* Updated Dr. Debanjali Das's specialization to "Internal Medicine Specialist" in [doctors.json](file:///e:/Web%20Dev/metro-city-diagnostics/lib/doctors.json) and synced [DoctorsCatalog.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/DoctorsCatalog.tsx) to map it under "Medicine & Diabetology".
* Filtered the specialist doctor dropdown selection list in the doctor consultation booking form to display only the pre-selected doctor and hide all other doctors when a doctor is pre-selected via query parameters, ensuring generic bookings still show the full list.
* Integrated Razorpay Standard Web Checkout into the booking form, creating backend routes at `/api/create-order` and `/api/verify-payment`, dynamically loading the checkout SDK, and displaying verification summaries upon successful payment.
* Increased consultation fees by ₹50 for all doctors inside [doctors.json](file:///e:/Web%20Dev/metro-city-diagnostics/lib/doctors.json) to cover Razorpay payment gateway transaction and settlement fees.
* Integrated Google Sheets database tracking for all booking transactions, logging initial details as `PENDING` upon order creation, updating status to `PAID` upon signature verification, logging `CANCELLED`/`FAILED` states, and adding direct `CONFIRMED` entries for unpaid lab bookings.
* Added the rounded branding clinic logo (`public/logo.png`) to the downloaded/printed payment receipt header next to the clinic name with high-fidelity, circular-cropped styling.
* Increased all diagnostic test prices in `lib/labtests.json` and checkup package prices in `lib/content.ts` by ₹50 to cover online gateway transaction fees, matching the doctor consultation price-harden pattern.
* Added a demo doctor (`Dr. Payment Test (Demo)`) to `lib/doctors.json` with a ₹10 fee for real-time gateway checkout testing.
* Fixed deprecated `React.FormEvent` issues in client components (`BookingForm.tsx`, `ContactForm.tsx`, `ServicesCatalog.tsx`) by replacing them with `React.SyntheticEvent`.
* Resolved mobile redirection behavior: integrated Android Chrome Intent URI scheme targeting the `com.whatsapp` package (`intent://send?...#Intent;scheme=whatsapp;package=com.whatsapp;end`) on Android devices to specifically force-open standard WhatsApp and bypass WhatsApp Business/app choose dialogues completely. Falls back to `whatsapp://send` on other mobile OSes (like iOS) and WhatsApp Web on desktops. Sanitized all complex unicode emojis and bullet points from the pre-filled templates in [BookingForm.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/BookingForm.tsx), [ContactForm.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/ContactForm.tsx), and [DoctorCard.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/DoctorCard.tsx) to prevent parsing failures and encoding replacement characters () on mobile screens.
* Upgraded the payment receipt generation flow in [BookingForm.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/BookingForm.tsx) to build and download the PDF invoice silently in the background using `jsPDF` instead of launching `window.print()` in a new tab. This eliminates browser popup blocks and blocks to the execution thread, ensuring standard WhatsApp auto-redirects launch immediately and successfully after payment verification.
* Integrated Age (numeric) and Gender (dropdown select) inputs to the booking pathway inside [BookingForm.tsx](file:///e:/Web%20Dev/metro-city-diagnostics/components/BookingForm.tsx), updating validation logic, the payment summary screens, the pre-filled WhatsApp templates, the backend webhook payload structure in [route.ts](file:///e:/Web%20Dev/metro-city-diagnostics/app/api/log-booking/route.ts), and the printed PDF invoice layout.
* Removed the demo doctor (`Dr. Payment Test (Demo)`) from [doctors.json](file:///e:/Web%20Dev/metro-city-diagnostics/lib/doctors.json) to clean up the production consultant lists.
* Compressed massive homepage background/poster images: reduced `banner.png` (1.56 MB) by 91% to `banner.webp` (142 KB) and `metro-city-diagnostics-exterior.png` (2.3 MB) by 91% to `metro-city-diagnostics-exterior.webp` (206 KB) using `sharp`, and updated all code references in `app/page.tsx` accordingly.
* Resolved contrast accessibility failures: updated the `--color-gold-600` and `--color-gold-700` theme variables in `app/globals.css` to WCAG AA compliant colors (`#926A12` and `#855F0D` respectively), updated the copyright footer text color to compliant `text-neutral-400`, and added `aria-hidden="true"` to decorative timeline numbers (`01`, `02`, `03`) on the homepage.
* Fixed heading sequence errors: reordered `h4` tags to `h3` tags in the feature highlights and local maps sections, and changed patient review author names from `h5` to `<p>` tags to prevent document outline hierarchy skips.
* Addressed audio/video validation guidelines: created a descriptive WebVTT track captions file (`public/assets/captions.vtt`) for the silent background clinic tour video, adding a default `<track>` node inside the `<video>` element.
* Resolved React hydration mismatches on the homepage: hardcoded the static copyright year to `2026` in the footer component and implemented a timezone-independent date format helper (`formatDate`) for review timestamps to prevent rendering discrepancies between UTC build machines and user-local browsers.
* Updated the footer Google Maps Location link to point directly to the verified Metro-City Diagnostics business location in Meherpur, Silchar.
* Ran a GEO / AI-SEO / AEO audit (2026-12-20); findings and the 30-day plan are in `GEO-AUDIT-REPORT.md` (score 35/100).
* GEO fixes, batch 1 (2026-12-20):
  * `app/robots.ts`: stopped disallowing `/_next/`, so crawlers can load JS, CSS and `next/image` assets.
  * `app/sitemap.ts`: removed the 404 `/reports`, added `/gallery`, dropped the build-time `lastModified`.
  * `lib/seo.ts`: schema geo set to the verified Maps pin (24.8015045, 92.7856508); schema `image` now `/og-image.jpg` (was a 404); added `hasMap`; removed the missing `favicon.svg` / `apple-touch-icon.png` (apple icon now `/logo.png`); `medicalTestJsonLd` no longer misuses `usedToDiagnose` / `preparation`.
  * Added `public/llms.txt`.
  * `app/page.tsx`: the "Starting from" package banner now derives its price from `packages` (was a stale ₹1,100).
  * `app/doctors/page.tsx`: title and description cover all specialties instead of one doctor.
  * `next.config.ts`: added X-Content-Type-Options, X-Frame-Options, Referrer-Policy and Permissions-Policy headers. CSP deferred (needs Razorpay / Maps / JSON-LD allow-lists).
* GEO fixes, batch 2 (2026-12-20), using facts confirmed by the user:
  * Rating unified to "4.9+ on Google" via `SITE.ratings` (navbar, About page, trust badges). Schema `aggregateRating` removed (self-served ratings are against Google policy; review count not confirmed).
  * Founding date confirmed as January 2025: `SITE.foundingDate` added to the `MedicalBusiness` schema; "20+ years" badge changed to "Est. 2025".
  * Home sample collection confirmed free within Silchar; FAQ answer updated.
  * Added `components/FaqSection.tsx` (native `<details>`, server-rendered) on the homepage (with `FAQPage` schema) and `/contact` (without, to avoid duplicate markup). `Faq.hidden` / `publishedFaqs` keep the unconfirmed NABL question off the site.
  * Accreditation wording left unchanged at the user's request.
* GEO fixes, batch 3 (2026-12-20):
  * `lib/seo.ts`: added `doctorsJsonLd()`, an ItemList of 19 `IndividualPhysician` entries plus the IHR OPD as a `MedicalClinic`, each with `medicalSpecialty` (mapped to schema.org enum values), `knowsAbout`, image, OPD timing and `practicesAt` the organization. Emitted on `/doctors` with a BreadcrumbList.
  * `components/DoctorCard.tsx`: each card has `id="doctor-{id}"` (anchor target for the schema URLs; `scroll-mt-28` clears the sticky header).
  * `app/services/[slug]/page.tsx`: added BreadcrumbList schema (Home › Services › test); removed unused icon imports.
* GEO fixes, batch 4 (2026-12-20), answer-first content on service pages:
  * `lib/content.ts`: fixed `preparationMapping` keys that no longer matched renamed tests in `labtests.json` (CBC + ESR, Liver Function Test with GGT, Kidney Function Test with Electrolytes, Stool RE Test). The LFT page had been showing "No specific preparation required" instead of the 8-hour fast.
  * Added `lib/service-answers.ts`: builds an answer-first intro and 4 FAQs per service purely from its price, preparation, sample type and turnaround (no new medical claims). Home-collection answers only for blood, urine and package categories.
  * All 38 `/services/[slug]` pages show the intro under the H1 and a per-test FAQ with `FAQPage` schema. `FaqSection` now accepts `faqs` and `title` props.
  * Added `formatINR()` to `lib/utils.ts` (used by the homepage and service answers).
* GEO fixes, batch 5 (2026-12-20):
  * `lib/content.ts`: `featuredServicesList` now uses the current names for CBC + ESR, LFT with GGT and KFT with Electrolytes, restoring them to the homepage (18 featured cards).
  * Package slugs renamed: `mm673/674/675` → `mm-b2b-silver/gold/platinum-health-package`. Map lives in `lib/legacy-slugs.ts` (dependency-free); `next.config.ts` issues permanent 308 redirects from the old URLs; `BookingForm` resolves old `?test=` slugs via `resolveServiceSlug`.
  * Escaped quotes/apostrophes flagged by `react/no-unescaped-entities` on the homepage and About page.
  * Remaining lint errors are pre-existing `any` types and a setState-in-effect in the payment API routes and `BookingForm`; left for a separate change.
* GEO fixes, batch 6 (2026-12-20), user delegated the copy decisions:
  * `BookingForm`: replaced "Secure, HIPAA-compliant patient diagnostics handling" (HIPAA is US law) with "Your details are used only to confirm your booking. Online payments are processed securely by Razorpay."
  * `app/about/page.tsx`: rewrote the overview, location, history, services and summary copy using only facts already on the site. Removed the "product testing" claims, the "leader in the Sonography Centres sector" claim, and the RCT / sinusitis / fistula "testing" line (specialist OPDs are now described accurately). Test, package and consultant counts are computed from content. Kept "Established 01-2025" and the "Our Certifications" sidebar unchanged (accreditation wording kept at the user's request).
* GEO re-audit (2026-12-20): score 35 → 50/100; `GEO-AUDIT-REPORT.md` rewritten with fixed vs open items (R1–R16).
* GEO fixes, batch 7 (2026-12-20), metadata from the re-audit:
  * Homepage title/description shortened via `HOME_TITLE` / `HOME_DESCRIPTION` in `lib/seo.ts` (48 / 148 chars). `SITE.description` is still used in schema.
  * Service pages: `getServiceMetaDescription()` in `lib/service-answers.ts` builds a price-first description from whole sentences, capped at 160 chars (was the 40-character one-liner).
  * Removed the doubled brand name from the About, Privacy and Terms titles (the layout template already appends it); About description trimmed to 158 chars; /doctors description trimmed from 250 to 146 chars.
* Doctor profile pages (2026-12-20):
  * New route `app/doctors/[slug]/page.tsx`, one static page per entry in `lib/doctors.json` (20, slug = `id`, `dynamicParams = false`). Answer-first summary, qualifications, affiliation, highlights, OPD timing, fee, booking/WhatsApp/call, related specialists, and a 4-question FAQ with `FAQPage` schema.
  * `lib/doctors.ts` builds all profile text (intro, meta description ≤160 chars, FAQs, related doctors) only from the JSON record.
  * `lib/seo.ts`: `doctorNode()` shared by `doctorsJsonLd()` (the /doctors ItemList) and the new `doctorJsonLd()`; each doctor's `url` is now `/doctors/{id}` and `@id` is `/doctors/{id}#physician`. `MEDICAL_SPECIALTY_MAP` exported.
  * `DoctorCard`: doctor name links to the profile and a "View full profile" link sits above the booking buttons; escaped the quote characters around the IHR tagline.
  * Sitemap now lists the 20 profiles (67 URLs); `public/llms.txt` lists each doctor with designation and OPD timing.
  * Data fix: Dr. Rohan Nath's designation "Consultation Urologist" → "Consultant Urologist".
* GEO fixes, batch 8 (2026-12-20), code items from the re-audit:
  * Fonts self-hosted with `next/font/local` (`app/fonts`, Fontsource variable Latin builds, OFL licences alongside) after a Vercel build failed fetching Google Fonts.
  * Schema: removed `organizationJsonLd` (a second `Organization` node with the same `@id` on 7 pages); its `contactPoint` is merged into `medicalBusinessJsonLd`, which the layout emits once per page. `medicalSpecialty` now uses schema.org enumeration URLs.
  * Added `clinicVideoJsonLd` (VideoObject, homepage; uploadDate = date the video was added to the repo) and `imageGalleryJsonLd` (/gallery). Gallery captions live in `lib/gallery.ts` and replace the "Gallery Image N" alt text.
  * Removed the placeholder Twitter handle and the duplicate favicon entry in `metadata.icons`.
  * Page weight re-measured at 24–25 KB compressed; no refactor needed.
  * `GEO-AUDIT-REPORT.md` updated: R2, R4–R6, R11–R15 fixed; new R17 (gallery copy vs photos). Owner decided 2026-12-20 to keep the gallery copy as it is.

* Indexing fix (2026-12-25), from the Search Console coverage export (39 "Discovered – currently not indexed", 1 "Crawled – currently not indexed", 7 indexed as of 21 Dec):
  * Root cause: nothing in the server HTML linked to the 38 `/services/[slug]` pages. `/services` was prerendered while `ServicesCatalog` calls `useSearchParams`, so the catalogue was client-rendered (HTML only had the "Loading Diagnostics Catalog..." fallback), and catalogue and homepage cards only linked to `/book?test=`.
  * `app/services/page.tsx` now calls `connection()` (per-request render, per the Next 16 useSearchParams docs), so the full catalogue, including filtered `?category=` / `?q=` views, is in the HTML.
  * Service card titles (catalogue and homepage) link to `/services/{slug}`, plus a "View details, preparation & FAQs" link under Book Now. Homepage doctor names link to `/doctors/{id}`.

## Next Up
* Await user confirmation of the full-width horizontal scrolling gallery and layout styles.

## Open Questions
* GEO audit facts still needed from the clinic: Google review count (rating confirmed as 4.9+); NABL status (FAQ hidden until confirmed); the lab director's name and registration number; whether to reword the vague "Our Certifications" sidebar on the About page.

## Architecture Decisions
* **Tailwind v4 Setup:** Adopted Tailwind v4 CSS configuration via the `@theme` directive inside `app/globals.css` rather than a standard root `tailwind.config.ts`.
* **Zero-DB v1 CMS:** Configured a file-based CMS storage model in `lib/content.ts` to keep page delivery fast and serverless.
* **WhatsApp Direct Integration:** Implemented direct WhatsApp URL API redirections for frictionless, real-time message handling.

## Session Notes
* Setup of the root context folder is complete. The system will leverage these files to manage build context across sessions.
* **Maintenance Mode (2026-10-30, since lifted):** The site-wide notice in `components/Maintenance.tsx` is currently disabled: `<Maintenance />` is commented out in `app/layout.tsx` and the normal site is live. To re-enable it, uncomment `<Maintenance />` and comment out Navbar, page content, Footer and MobileStickyBar.
