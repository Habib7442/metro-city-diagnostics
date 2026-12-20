# GEO / AI-SEO / AEO Audit Report: Metro-City Diagnostics

**Audit Date:** 20 December 2026
**URL:** https://www.metrocitydiagnostics.com
**Business Type:** Local Business (diagnostic centre, pathology lab and specialist OPD), with online booking and payment
**Pages Analyzed:** 47 sitemap URLs listed; 3 live pages fetched in full (home, `/services/lipid-profile`, `/doctors`); all 11 routes reviewed in source code
**Method:** Live fetches (HTML, headers, robots.txt, sitemap, llms.txt, assets), AI-crawler user-agent tests, web searches for brand presence, and a full review of the Next.js source code.

---

## Executive Summary

**Overall GEO Score: 35/100 (Critical)**

The technical base is solid. Pages are server-rendered, every AI crawler gets a 200 response, HTTPS and redirects are correct, and a detailed `MedicalBusiness` schema is live. AI engines can read the site, but they have little reason to cite it. The content is mostly short marketing copy with no question-and-answer blocks. The brand barely exists on the third-party sites that AI engines rely on. Trust signals contradict each other: three different star ratings, an "Established 01-2025" claim next to a "1976" email address, and About-page copy about root canals and "product testing". The biggest gains will come from fixing trust and consistency, building out the existing FAQ and test content, and getting listed on Indian health directories.

### Score Breakdown

| Category | Score | Weight | Weighted Score |
|---|---|---|---|
| AI Citability | 38/100 | 25% | 9.5 |
| Brand Authority | 15/100 | 20% | 3.0 |
| Content E-E-A-T | 35/100 | 20% | 7.0 |
| Technical GEO | 58/100 | 15% | 8.7 |
| Schema & Structured Data | 50/100 | 10% | 5.0 |
| Platform Optimization | 22/100 | 10% | 2.2 |
| **Overall GEO Score** | | | **35/100** |

### What is already working
- **Server rendering:** `curl` returns the full HTML, including prices, doctor names and preparation steps, so AI crawlers that don't run JavaScript still see all the content.
- **AI crawlers allowed:** GPTBot, ClaudeBot, PerplexityBot and Google-Extended each get HTTP 200. robots.txt doesn't block any of them.
- **Redirects and security transport:** non-www returns a 301 to www, HTTP returns a 308 to HTTPS, and HSTS is set (`max-age=63072000`).
- **Unique metadata:** every page checked has its own `<title>`, meta description, canonical URL and `og:image`.
- **Facts AI engines can use:** each service page has a price, preparation steps and a turnaround time, which are exactly what AI answers quote.
- **Business schema:** `MedicalBusiness` includes the address, geo coordinates, opening hours, area served and the tests offered.

---

## Critical Issues (Fix Immediately)

### C1. robots.txt blocks `/_next/`, so Google can't load the site's JS, CSS or images
- **Where:** [app/robots.ts](app/robots.ts) has `disallow: ['/api/', '/admin/', '/_next/']`.
- **Why it matters:** Next.js serves every script, stylesheet and optimized image from `/_next/static/` and `/_next/image`. When Googlebot renders the page (which also feeds AI Overviews), it can't load those files. Images then never reach Google Images, and Google can't see the page the way a visitor does. Every `next/image` on the site, including the clinic exterior, the gallery and all doctor photos, is invisible to crawlers.
- **Fix:** remove `'/_next/'` from the disallow list. Keep `/api/` blocked.

### C2. The star ratings contradict each other, and the schema rating doesn't match the page
| Location | Rating shown |
|---|---|
| JSON-LD `aggregateRating` (every page) | **4.8 from 824 reviews** |
| Navbar badge | **4.9** |
| About page (written 3 times) | **5.0 from 323 reviews** |
| Review cards | "5.0 Rating" |
- **Why it matters:** Google's review-snippet policy doesn't allow self-serving `aggregateRating` on a LocalBusiness's own site, and the schema number doesn't match the visible page. AI systems check facts against other sources, and conflicting numbers lower their confidence in everything else on the site.
- **Fix:** pick the real current figure from your Google Business Profile and use it everywhere. Remove `aggregateRating` from the JSON-LD, or at least make it match the page exactly.

### C3. The About page has wrong and contradictory facts
In [app/about/page.tsx](app/about/page.tsx):
- **Founding date:** it says "Established 01-2025", but the email is `metrocitydiagnostics1976@gmail.com` and `trustBadges` says "20+ years". AI engines will report whichever version they find first.
- **Wrong services:** it lists "RCT (Root Canal), Sinusitis, Fistula Treatment" and "lab services for product testing". The site offers none of these. This text appears to be copied from a directory template.
- **Wrong category:** it calls the centre a leader in the "Sonography Centres sector", but the site is a pathology and multi-speciality diagnostic centre.
- **Fix:** rewrite the page with the real history (founding year, founders, lab director), real equipment and real accreditations.

---

## High Priority Issues (Fix Within 1 Week)

### H1. No `llms.txt` (returns 404)
AI agents and LLM crawlers look for `/llms.txt` to get a curated summary of a site. A ready-to-use draft is in Appendix B.

### H2. No question-and-answer content anywhere on the site (the biggest AEO gap)
- **The FAQ is written but never shown:** [lib/content.ts](lib/content.ts) contains 7 FAQs in `faqs`, but no page renders them, and `faqJsonLd()` in [lib/seo.ts](lib/seo.ts) is never called.
- **Service pages are thin:** `/services/lipid-profile` has a one-line description ("Measures cholesterol and triglyceride levels."), and every test uses that one line for both its short and long description.
- **Why it matters:** AI answers like "how much does a lipid profile cost in Silchar" or "do I need to fast for a thyroid test" are built from short, self-contained Q&A passages, and the site has none.
- **Fix:** add a visible FAQ section to the homepage, `/contact` and each service page, and add `FAQPage` JSON-LD. Each answer should be 40–80 words, open with the direct answer, and include a number (price, hours or turnaround). See the templates in the Citability section below.

### H3. Almost no brand presence on third-party sites
Web searches for "Metro-City Diagnostics Silchar" turned up **one** third-party listing: [Eka Care](https://www.eka.care/doctor/alok-1745334955), where the clinic is listed as a "doctor". There was nothing on Practo, Justdial, Facebook, YouTube, Reddit or Bajaj Finserv Health. For "best diagnostic centre in Silchar", the results were all [Redcliffe Labs](https://redcliffelabs.com/silchar), [Metropolis](https://www.metropolisindia.com/labs/assam/silchar), [Bajaj Finserv Health](https://www.bajajfinservhealth.in/lab-tests/silchar/diagnostic-centers) and [Medinova Diagnostics](https://www.bajajfinservhealth.in/hospitals/cachar/medinova-diagnostic-services-birbal-bazar). Medinova is a direct competitor in the same part of Meherpur. AI engines recommend businesses that several independent sources agree on.

### H4. Your name, address, phone and hours differ across sources
| Field | Website | Eka Care | Schema |
|---|---|---|---|
| Hours | Mon–Sat 7:30 AM–8:30 PM, Sun closed | 8 AM–8 PM, **every day** | Mon–Sat 07:30–20:30 |
| Address | "Co-operative, near Vivekananda, Meherpur, Birbal Bazar" | "101, Near Vivekananda Co-operative, Meherpur" | Same as the website |
| Geo coordinates | — | — | **24.8333, 92.7789 (about 3.5 km from the real location)** |

The Google Maps place used on the site is at **24.8015, 92.7857**. The schema coordinates are marked "Approximate" in [lib/seo.ts:1348](lib/seo.ts#L1348).
**Fix:** set the schema coordinates to the Maps pin, standardise one address string (including "101"), and correct the Eka Care listing.

### H5. No `Physician` schema for the 20 consultants
The `/doctors` page lists 20 specialists with their qualifications, but none of them are in the structured data. "Neurosurgeon in Silchar" and "gynaecologist in Silchar" are common AI and local searches. Add a `Physician` entry for each doctor with `medicalSpecialty`, `hasCredential`, `worksFor` pointing to `#organization`, and an `availableService`.

---

## Medium Priority Issues (Fix Within 1 Month)

- **M1. Sitemap errors:** it lists `/reports`, which returns 404, and leaves out `/gallery`. Every `lastmod` is the build time (`2026-11-03T02:26:33Z`), which tells crawlers nothing. See [app/sitemap.ts](app/sitemap.ts).
- **M2. Package URLs are codes:** `/services/mm673`, `/mm674` and `/mm675` say nothing to a search engine. Use names like `/services/mm-b2b-silver-health-package` and add 301 redirects from the old URLs.
- **M3. `/doctors` title and description name only one doctor** ("Dr. Debanjali Das & Specialized Consultants"). Retarget to something like "Specialist Doctors in Silchar — Neurosurgery, Urology, Cardiology, Gynaecology & more".
- **M4. Homepage price is out of date:** it says "Starting from just ₹1,100". After the ₹50 increase the Silver package is ₹1,150, and the cheapest package overall is Champ 1 at ₹725.
- **M5. Health claims that can't be backed up:** "Secure, HIPAA-compliant patient diagnostics handling" (HIPAA is a US law and doesn't apply here) and "EQAS Standard Certified" with no proof. AI systems trained to be cautious about health content mark unverifiable claims down. Replace them with real facts, such as your NABL status, EQAS provider and participation years, and the pathologist's registration number.
- **M6. No named medical authority:** the site never names the pathologist or radiologist who signs the reports. For health content, a named, qualified person is the strongest trust signal. Add a "Lab Director" card with name, MD qualification and registration number.
- **M7. Doctor images are AI illustrations, not real photos.** The progress tracker records that 16 avatars were AI-generated, and `/logo.png` carries C2PA "trainedAlgorithmicMedia" metadata. Real photos build trust, and AI-generated portraits of real doctors can mislead patients.
- **M8. Reviews can't be verified:** the homepage cards say "Verified Review" but don't link to Google, and one review is cut off mid-sentence ("My experience at Metro-City Di..."). Link each card to the Google Business Profile.
- **M9. No breadcrumbs:** `breadcrumbJsonLd()` exists but is never used. Add it to `/services/[slug]` and `/doctors`.
- **M10. Security headers are missing:** there's no `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options` or `Referrer-Policy`. Add them via `headers()` in [next.config.ts](next.config.ts).

## Low Priority Issues

- **L1. Missing icon and image files:** `/favicon.svg`, `/apple-touch-icon.png` and `/og/default.png` (the schema `image`) all return 404.
- **L2. Search-console verification is empty:** the Google and Bing tokens are blank in `defaultMetadata.verification`. Bing feeds ChatGPT search and Copilot, so verifying in Bing Webmaster Tools matters for AI visibility.
- **L3. Placeholder Twitter handle:** `twitterHandle: '@metrocitydiag'` is marked as a placeholder. Remove it unless the account exists.
- **L4. Heavy homepage:** the HTML is 264 KB because the homepage is a client component and the full service and doctor data is embedded. Turning `app/page.tsx` into a server component with small client islands would speed up LCP.
- **L5. `sameAs` lists only Google links:** add Facebook, Instagram, YouTube and Practo once those profiles exist.
- **L6. Schema property misuse:** `MedicalTest.usedToDiagnose` is set to the sample type, for example "Blood". It should name a condition. `preparation` isn't a valid property of `MedicalTest`.
- **L7. Doubled organization schema:** the full `MedicalBusiness` block renders on every page, and some pages add a second `Organization` block with the same `@id` but different types. Merge them.

---

## Category Deep Dives

### AI Citability (38/100)

**Strong passages (worth keeping and copying):**
> "Lipid Profile Test — ₹950. 12-hour overnight fast required. Water is allowed. Avoid alcohol for 24 hours. Reports within 12 hours via WhatsApp and Email."

This passage gives a specific entity, a price, preparation steps and a turnaround time, which is the ideal pattern. It's spread across separate UI boxes, though, and never written out as one sentence.

**Weak passages:**
> "Experience patient-first diagnostics with convenient home sample collection across Cachar." (vague marketing; no facts)
> "Measures cholesterol and triglyceride levels." (the entire long description of a test page)
> "A trusted partner in your healthcare journey, delivering high-precision laboratory testing…" (generic)

**Rewrite templates (answer-first, 40–80 words, self-contained):**

*Service page intro (lipid profile):*
> A lipid profile test at Metro-City Diagnostics, Silchar costs ₹950 and measures total cholesterol, HDL, LDL, VLDL and triglycerides. You need a 12-hour overnight fast (water is allowed). Samples are collected at our Meherpur centre or at home anywhere in Silchar, and reports arrive on WhatsApp and email within 12 hours.

*FAQ (hours):*
> **What are Metro-City Diagnostics' opening hours?** Metro-City Diagnostics in Meherpur, Silchar is open Monday to Saturday, 7:30 AM to 8:30 PM, and closed on Sunday. Samples can be collected throughout opening hours, and home collection can be booked online or by calling 099573 57278.

*FAQ (home collection):*
> **Does Metro-City Diagnostics offer home sample collection in Silchar?** Yes. A trained phlebotomist collects blood and urine samples from homes across Silchar, Monday to Saturday. Book online at metrocitydiagnostics.com/book or call 099573 57278. Reports are sent on WhatsApp and email, usually within 12–24 hours.

**Pages with no quotable content:** `/about` (all generic), `/gallery` (images with no descriptions), `/book` (form only).

### Brand Authority (15/100)

| Platform | Status |
|---|---|
| Google Business Profile | Exists; there's a review link `g.page/r/CQDHJDBocAP2EBM` |
| Eka Care | Listed, but with the wrong hours and listed as a "doctor" |
| Practo | Not found |
| Justdial | Not found |
| Bajaj Finserv Health | Not found (competitor Medinova is listed) |
| Facebook / Instagram | Not found (empty in `SITE.social`) |
| YouTube | Not found (a clinic tour video exists on the site but isn't on YouTube) |
| Reddit / Quora | No mentions |
| Wikipedia / Wikidata | None |
| Local news (Barak Bulletin, Sentinel Assam) | No mentions found |
| Your own site in the web search results | Didn't appear for its own brand name (the search tool is US-based, so this is indicative only) |

### Content E-E-A-T (35/100)

| Signal | Status |
|---|---|
| **Experience** | Real clinic photos, a clinic video and a map embed are good. Reviews aren't linked to their source. |
| **Expertise** | The 20 doctors have qualifications, which is good. No pathologist or lab director is named. Test content is one line long. |
| **Authoritativeness** | No accreditation proof (the FAQ itself says "[Update with actual accreditation status.]"). No press coverage or affiliations. |
| **Trustworthiness** | Contradictory ratings and founding date, About copy for unrelated services, a HIPAA claim, AI-generated portraits, and two different emails (the site uses `…1976@`, the PDF receipt uses `…1978@`). Privacy and terms pages exist, which helps. |
| **Freshness** | No dated content, no blog, and no "last updated" on prices. |

### Technical GEO (58/100)

| Check | Result |
|---|---|
| Server-rendered HTML | ✅ Content is in the raw HTML |
| AI crawler access (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) | ✅ All return 200 and none are disallowed |
| robots.txt | ❌ Blocks `/_next/` (C1) |
| llms.txt | ❌ 404 |
| HTTPS / HSTS / www canonical | ✅ |
| Sitemap | ⚠️ One 404 URL, one page missing, meaningless lastmod |
| Canonical and meta per page | ✅ |
| Security headers (CSP, XFO, XCTO, Referrer-Policy) | ❌ Missing |
| Icon and image files | ⚠️ 3 return 404 |
| Page weight | ⚠️ 264 KB HTML on the homepage, 257 KB on `/doctors` |
| CDN caching | ✅ Vercel cache HIT |

### Schema & Structured Data (50/100)

**Found:** `MedicalBusiness / MedicalClinic / LocalBusiness / MedicalOrganization` (with address, geo, opening hours, area served, specialties and 9 `MedicalTest` entries), `WebSite`, `Organization` (on inner pages), and `MedicalTest` with an `Offer` on service pages.

**Problems:** a self-serving and mismatched `aggregateRating` (C2), geo coordinates 3.5 km off (H4), a 404 `image`, misused `usedToDiagnose` and `preparation`, and duplicate organization nodes.

**Missing:** `FAQPage`, `Physician` (×20), `BreadcrumbList`, a priced `Offer` for each package, `VideoObject` for the clinic tour, `ImageGallery` for `/gallery`, and `hasMap` and `founder` / `foundingDate` on the organization.

### Platform Optimization (22/100)

| Platform | Readiness | Main gap |
|---|---|---|
| Google AI Overviews | Fair | `/_next/` block, no FAQ blocks, rating conflict |
| ChatGPT search | Poor | Not verified in Bing, few third-party mentions |
| Perplexity | Poor | Relies on directory and review sites, where you're barely listed |
| Gemini | Fair | Depends heavily on the Google Business Profile, so keep it complete and consistent |
| Bing Copilot | Poor | No Bing Webmaster verification or IndexNow |

---

## Quick Wins (Implement This Week)

1. **Unblock `/_next/` in robots.txt.** This is a one-line change and lets Google render the site and index its images.
2. **Make the rating consistent.** Use one real figure from the Google Business Profile everywhere, and remove `aggregateRating` from the JSON-LD or make it match.
3. **Publish `/llms.txt`.** The draft in Appendix B is ready to use, with a 10-minute review.
4. **Show the FAQ and add `FAQPage` schema.** The data is already in `lib/content.ts`. Fix the accreditation placeholder answer first.
5. **Fix the facts and the sitemap.** Correct the schema coordinates to 24.8015, 92.7857, remove `/reports`, add `/gallery`, and update the homepage "₹1,100" price.

## 30-Day Action Plan

### Week 1: Trust and consistency
- [ ] Unblock `/_next/`; fix sitemap entries
- [ ] Make the rating, founding year and email consistent across the site
- [ ] Rewrite the About page with real history, the lab director, equipment and accreditation
- [ ] Remove the "HIPAA-compliant" and unproven certification claims
- [ ] Publish `llms.txt`

### Week 2: Answer-ready content (AEO)
- [ ] Add a visible FAQ and `FAQPage` schema to the homepage and `/contact` (10–15 questions)
- [ ] Write 120–200 word answer-first intros for the 12 featured tests (what it measures, price, fasting, turnaround, home collection)
- [ ] Add a 3–4 question FAQ to each service page (Do I need to fast? How long until results? Is home collection available? What does it cost?)
- [ ] Retitle `/doctors` and rename the `mm673/4/5` URLs, with 301 redirects

### Week 3: Structured data
- [ ] Add `Physician` schema for all 20 doctors and `BreadcrumbList` for service pages
- [ ] Fix the `MedicalTest` property misuse; add `VideoObject` and `ImageGallery`
- [ ] Merge the duplicate organization nodes; add `foundingDate`, `founder` and `hasMap`
- [ ] Add security headers; restore the 3 missing icon and image files

### Week 4: Off-site authority
- [ ] Create or claim listings on Practo, Justdial, Bajaj Finserv Health and Lybrate, all with identical details; correct Eka Care
- [ ] Create a Facebook page and a YouTube channel (upload the clinic tour), and add both to `sameAs`
- [ ] Verify the site in Google Search Console and Bing Webmaster Tools; enable IndexNow
- [ ] Ask happy patients for Google reviews that mention specific tests and doctors
- [ ] Pitch one local news story (new specialists, home collection, health camp) to Barak Valley outlets

**Expected score after 30 days:** about 60–65 (Fair), mostly from E-E-A-T, citability and schema. Brand authority builds over 2–3 months.

---

## AEO Target Questions

These are the questions local patients ask AI assistants. Each one should have a matching, quotable answer on the site.

| Question | Page that should answer it |
|---|---|
| Best diagnostic centre in Silchar | Homepage hero and an "Why choose us" block with verifiable facts |
| Lipid profile / thyroid / CBC test price in Silchar | Each `/services/[slug]` page intro |
| Is there home blood sample collection in Silchar? | Homepage FAQ and `/book` |
| Diagnostic centre open on Sunday in Silchar | FAQ (answer: closed on Sunday) |
| Neurosurgeon / urologist / gynaecologist in Silchar | `/doctors` with `Physician` schema |
| Full body checkup package price in Silchar | `/services?category=package`; a comparison table would help |
| How long do blood test reports take? | FAQ and service pages |
| ECG / EEG / NCV test cost in Silchar | Service pages (prices already exist) |

---

## Appendix A: Pages Analyzed

| URL | Title | Status | GEO Issues |
|---|---|---|---|
| / | Metro-City Diagnostics — Diagnostic Centre in Silchar — Trusted Pathology & Radiology Services | 200 | 6 (no FAQ, rating conflict, out-of-date price, heavy HTML, unlinked reviews, "HIPAA"/"EQAS" claims) |
| /services/lipid-profile | Lipid Profile Test — Test Fee, Prep & Timings | 200 | 3 (one-line description, no FAQ, schema misuse) |
| /doctors | Dr. Debanjali Das & Specialized Consultants — Book Appointment | 200 | 3 (narrow title, no Physician schema, AI portraits) |
| /about | About Metro-City Diagnostics — Meherpur, Silchar | reviewed in source | 4 (wrong services, founding date conflict, rating conflict, no named authority) |
| /services, /contact, /book, /gallery, /privacy, /terms | — | reviewed in source | Gallery isn't in the sitemap; no FAQ on contact |
| /reports | — | **404** | Listed in the sitemap |
| /llms.txt | — | **404** | Missing |
| /favicon.svg, /apple-touch-icon.png, /og/default.png | — | **404** | Referenced in metadata and schema |
| /robots.txt, /sitemap.xml, /og-image.jpg, /logo.png | — | 200 | `/_next/` block; sitemap errors |

## Appendix B: Draft `public/llms.txt`

```markdown
# Metro-City Diagnostics

> Diagnostic centre and pathology laboratory in Meherpur, Silchar, Assam (India), serving Silchar, Cachar and the Barak Valley. Blood tests, urine/stool tests, X-ray, ultrasound, ECG, EEG, NCV, EMG, BERA, echocardiography, full-body health checkup packages, home sample collection across Silchar, and specialist doctor consultations.

- Address: 101, Near Vivekananda Co-operative, Meherpur, Birbal Bazar, Silchar, Assam 788015, India
- Phone / WhatsApp: +91 99573 57278
- Hours: Monday–Saturday 7:30 AM – 8:30 PM; Sunday closed
- Online booking and payment: https://www.metrocitydiagnostics.com/book

## Services
- [All tests and packages with prices](https://www.metrocitydiagnostics.com/services)
- [Health checkup packages](https://www.metrocitydiagnostics.com/services?category=package)
- [Lipid Profile Test](https://www.metrocitydiagnostics.com/services/lipid-profile)
- [Thyroid Profile Test](https://www.metrocitydiagnostics.com/services/thyroid-profile)
- [ECG](https://www.metrocitydiagnostics.com/services/ecg)

## Doctors
- [Specialist consultants and OPD timings](https://www.metrocitydiagnostics.com/doctors)

## About
- [About the centre](https://www.metrocitydiagnostics.com/about)
- [Contact and directions](https://www.metrocitydiagnostics.com/contact)
- [Facility gallery](https://www.metrocitydiagnostics.com/gallery)
```
*(Check the "101" street number and the service list against the real business before publishing.)*

## Appendix C: Sources
- Live fetches and `curl` header checks of www.metrocitydiagnostics.com on 20 Dec 2026
- [Eka Care listing](https://www.eka.care/doctor/alok-1745334955)
- [Redcliffe Labs Silchar](https://redcliffelabs.com/silchar) · [Metropolis Silchar](https://www.metropolisindia.com/labs/assam/silchar) · [Bajaj Finserv Health: Silchar diagnostic centres](https://www.bajajfinservhealth.in/lab-tests/silchar/diagnostic-centers) · [Medinova Diagnostic Services, Birbal Bazar](https://www.bajajfinservhealth.in/hospitals/cachar/medinova-diagnostic-services-birbal-bazar)
