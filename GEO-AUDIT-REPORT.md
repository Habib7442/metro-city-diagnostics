# GEO / AI-SEO / AEO Audit Report: Metro-City Diagnostics

**Re-audit date:** 20 December 2026 (after fixes) · **Baseline audit:** 20 December 2026 (before fixes)
**URL:** https://www.metrocitydiagnostics.com
**Business type:** Local business (diagnostic centre, pathology lab and specialist OPD) with online booking and payment
**Pages analyzed:** all 47 sitemap URLs checked for status; 12 key pages fetched and parsed in full (home, services, 3 service pages, doctors, about, contact, book, gallery, privacy, terms); robots.txt, sitemap.xml, llms.txt, response headers, redirects and assets checked live.
**Method:** live `curl` fetches and HTML/JSON-LD parsing, AI-crawler user-agent tests, the brand-presence web searches from the baseline audit, and a full review of the Next.js source.

---

## Executive Summary

**Overall GEO score: 50/100 (Poor), up from 35/100 (Critical)**

Six batches of fixes went live on 20 December 2026. Google can now render the site and index its images, and every sitemap URL resolves. Each test and package page now opens with an answer-first summary and has its own FAQ with matching schema. The doctors are described in structured data, and the conflicting ratings, founding dates and About-page claims are gone. Most of what's left can only be done off the website: getting listed on Indian health directories, verifying with Bing, and naming a medical authority. That's why brand authority, which carries 20% of the score, hasn't moved.

### Score Breakdown

| Category | Before | After | Change | Weight | Weighted |
|---|---|---|---|---|---|
| AI Citability | 38 | **60** | +22 | 25% | 15.0 |
| Brand Authority | 15 | **15** | 0 | 20% | 3.0 |
| Content E-E-A-T | 35 | **48** | +13 | 20% | 9.6 |
| Technical GEO | 58 | **80** | +22 | 15% | 12.0 |
| Schema & Structured Data | 50 | **78** | +28 | 10% | 7.8 |
| Platform Optimization | 22 | **30** | +8 | 10% | 3.0 |
| **Overall GEO score** | **35** | **50** | **+15** | | **50.4** |

*Brand authority wasn't re-searched. Off-site listings can't change within a day, so the baseline findings still apply.*

---

## What Was Fixed (Live and Verified)

| # | Baseline issue | Fix | Live check |
|---|---|---|---|
| C1 | robots.txt blocked `/_next/` (scripts, styles and images) | Removed from the disallow list | robots.txt now blocks only `/api/` and `/admin/` |
| C2 | Three conflicting ratings; self-served `aggregateRating` of 4.8 from 824 reviews | One setting: "4.9+ on Google"; `aggregateRating` removed from the schema | No `AggregateRating` on any page |
| C3 | About page: wrong founding date, "product testing", RCT/fistula "testing", "Sonography Centres sector" | Rewritten from facts on the site; counts calculated from data; "Est. 2025" used everywhere | Old claims gone from `/about` |
| H1 | No `llms.txt` | Added | 200, 3 KB |
| H2 | No question-and-answer content; FAQ written but not shown | FAQ on the homepage (with schema) and `/contact`; answer-first intro and 4 FAQs on all 38 service pages | `FAQPage` on the homepage and every service page |
| H4 | Schema coordinates 3.5 km off | Set to the Google Maps pin 24.8015045, 92.7856508 | Live |
| H5 | No `Physician` schema | 19 `IndividualPhysician` entries plus the IHR OPD as a `MedicalClinic`, with specialties, timings, images and anchor links | Live on `/doctors` |
| M1 | Sitemap listed a 404 page, left out `/gallery`, used a fake lastmod | Fixed | 47 URLs, 0 non-200, no fake lastmod |
| M2 | Package URLs were `mm673/674/675` | Now `mm-b2b-silver/gold/platinum-health-package`, with 308 redirects; old booking links still work | `/services/mm673` returns 308 to the new URL |
| M3 | `/doctors` title named one doctor | "Specialist Doctors in Silchar — Book an Appointment" | Live |
| M4 | Homepage price out of date (₹1,100) | Calculated from package data (₹1,150) | Live |
| M5 | "HIPAA-compliant" claim | Replaced with an accurate note about booking data and Razorpay | Live |
| M9 | No breadcrumbs | `BreadcrumbList` on `/doctors` and all service pages | Live |
| M10 | No security headers | X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy | Live (CSP still to do) |
| L1 | Metadata pointed at 3 missing files | No longer referenced; Apple icon uses `/logo.png` | No live references |
| L6 | `MedicalTest` property misuse | Sample type and preparation moved into the description | Live |
| — | **Data bug found during the fixes:** 4 tests had lost their preparation notes, so the Liver Function Test said "no preparation" | Preparation table matched to the current test names | LFT shows "8-hour fast recommended" |
| — | CBC, LFT and KFT had dropped off the homepage | Restored (18 featured cards) | Live |

### Fixed after the re-audit (20 December 2026)

| # | Issue | Fix | Commit |
|---|---|---|---|
| R2 | Not verified in Bing | Owner imported the site from Google Search Console into Bing Webmaster Tools and submitted the sitemap | — |
| R4 | Service meta descriptions 43–45 characters | Price-first description built from the page data, 122–160 characters | `68c9dc9` |
| R5 | Homepage title 90 and description 293 characters | "Metro-City Diagnostics — Diagnostic Centre in Silchar" (53) and a 148-character description | `68c9dc9` |
| R6 | Brand name doubled in About, Privacy and Terms titles | Removed; `/doctors` description also cut from 250 to 146 characters | `68c9dc9`, `b367a69` |
| — | One shared doctors page | **A profile page for each of the 20 consultants** (`/doctors/{id}`): answer-first summary, OPD timing, fee, booking, related specialists, 4 FAQs, `IndividualPhysician`/`MedicalClinic`, `FAQPage` and `BreadcrumbList`. Sitemap is now 67 URLs; `llms.txt` lists each doctor | `f2ed970` |
| R11 | Second, conflicting `Organization` block with the same `@id` on 7 pages | Removed; its contact details merged into the one `MedicalBusiness` entity. Invalid `medicalSpecialty` values replaced with schema.org members (Pathology, LaboratoryScience, Radiography, Cardiovascular) | this batch |
| R12 | "Heavy pages" | Re-measured: 24–25 KB transferred after compression; the size is repeated icon markup, which compresses well. No change needed | — |
| R13 | Two favicon links | Duplicate removed from `metadata.icons` | this batch |
| R14 | Placeholder Twitter handle | Removed | this batch |
| R15 | No media schema | `VideoObject` for the clinic tour on the homepage; `ImageGallery` on `/gallery`, with real captions replacing "Gallery Image 1–4" alt text | this batch |
| — | A deploy failed when Google Fonts didn't respond during the build | Fonts are now stored in the project (`app/fonts`, SIL OFL 1.1) | this batch |

---

## Remaining Issues

### High priority

**R1. Brand authority off the website (unchanged; the biggest gap)**
The only third-party listing found was [Eka Care](https://www.eka.care/doctor/alok-1745334955), and its hours are wrong. The clinic wasn't found on Practo, Justdial, Bajaj Finserv Health, Facebook, YouTube or Reddit. Competitors that show up in "best diagnostic centre in Silchar" searches: [Redcliffe Labs](https://redcliffelabs.com/silchar), [Metropolis](https://www.metropolisindia.com/labs/assam/silchar), [Medinova (Meherpur)](https://www.bajajfinservhealth.in/hospitals/cachar/medinova-diagnostic-services-birbal-bazar).
→ Create matching listings with the same address, phone and hours; correct Eka Care; set up Facebook and YouTube (upload the clinic tour video); add them to `SITE.social` so they appear in `sameAs`.

**R3. No named medical authority**
No pathologist or lab director is named anywhere. This is the strongest trust signal missing for health content.
→ Add a "Lab Director" card with name, MD qualification and registration number, plus `Physician` schema.

### Medium priority

**R7. Accreditation and certifications not confirmed**
The NABL FAQ is hidden until confirmed. The About sidebar "Our Certifications" text ("…specialized Sonography Centres compliance…") is vague, and the homepage says "EQAS Standard Certified" with no proof. These were kept at the owner's request.
→ Once confirmed, state the real NABL/EQAS status with the provider name or certificate number.

**R8. Homepage reviews can't be verified**
The cards say "Verified Review" but don't link to Google, and one review is cut off ("My experience at Metro-City Di…").
→ Link the section to the Google Business Profile and replace the cut-off review.

**R9. Doctor portraits are AI illustrations**
The progress tracker notes that 16 avatars were generated, and the logo has C2PA "trainedAlgorithmicMedia" metadata.
→ Replace them with real photos as you get them.

**R17. Gallery text doesn't match the photos (new finding)**
`/gallery` is titled "Facility Wings & Imaging Suites" and promises pathology labs, radiography and sonography suites, but all four photos show the reception and waiting areas.
→ Add photos of the lab and imaging rooms, or reword the page to describe what is shown. *Kept as it is at the owner's request (20 Dec 2026).*

**R10. No Content-Security-Policy**
This was held back on purpose: it needs allow-lists for Razorpay, the Google Maps embed and the inline JSON-LD scripts.
→ Add it in report-only mode first, then enforce it after a test payment.

### Low priority

- **R16. Lint errors in payment code:** `npm run lint` fails on older `any` types in the three API routes and `BookingForm`, plus a setState-in-effect warning. The build isn't affected. Fix separately and test a real booking afterwards.

---

## Category Deep Dives

### AI Citability (60/100, was 38)
- **Strong:** every test and package page now opens with a self-contained paragraph AI engines can quote. Example from `/services/lipid-profile`:
  > "The Lipid Profile Test at Metro-City Diagnostics, Silchar costs ₹950. About this test: Measures cholesterol and triglyceride levels. Preparation: 12-hour overnight fast required; water is allowed; avoid alcohol for 24 hours. Sample: Blood. Reports are sent on WhatsApp and email within about 12 hours, or can be collected in person. Home sample collection is free anywhere in Silchar city."
- **FAQ coverage:** 6 site-wide FAQs (homepage and contact) and 4 per service page, giving 158 question-and-answer pairs in all.
- **Still weak:** test descriptions are one line long (what the test is for, normal ranges, when a doctor orders it), there are no comparison tables (for example, Silver vs Gold vs Platinum), and there are no guides ("How to prepare for a blood test").

### Brand Authority (15/100, unchanged)
See R1. This is now the main thing holding the score down.

### Content E-E-A-T (48/100, was 35)
- **Fixed:** the rating, founding date and About copy are consistent; the HIPAA claim is gone; the About page links to the Google reviews; the doctors' qualifications are in the schema.
- **Missing:** a named lab director, confirmed accreditation, real doctor photos, verifiable homepage reviews, and dated content.

### Technical GEO (80/100, was 58)
| Check | Result |
|---|---|
| Server-rendered HTML | ✅ |
| AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, OAI-SearchBot, Bingbot) | ✅ All return 200 |
| robots.txt | ✅ Fixed |
| llms.txt | ✅ |
| Sitemap (67 URLs, including 20 doctor profiles) | ✅ 0 non-200 |
| HTTPS, HSTS, www canonical, redirects | ✅ |
| Security headers | ⚠️ 4 of 5 (no CSP) |
| Meta description lengths | ✅ Fixed (R4, R5) |
| Page weight | ✅ 24–25 KB compressed on the largest pages |

### Schema & Structured Data (78/100, was 50)
- **Live:** `MedicalBusiness` (accurate geo, `hasMap`, `foundingDate`, opening hours), `WebSite`, `FAQPage` (homepage and 38 service pages), `IndividualPhysician` ×19 and `MedicalClinic` in an `ItemList`, `BreadcrumbList`, and `MedicalTest` with `Offer` prices.
- **Added since:** one profile page per doctor with its own `IndividualPhysician` entity, `VideoObject`, `ImageGallery`; the duplicate organization block is gone (R11, R15).
- **Remaining:** a `sameAs` list that only has Google links (add Facebook, YouTube and directory listings once they exist).

### Platform Optimization (30/100, was 22)
| Platform | Readiness | Main gap |
|---|---|---|
| Google AI Overviews | Good | Needs third-party confirmation of the business |
| Gemini | Fair | Depends on the Google Business Profile being complete and consistent |
| ChatGPT search | Fair | Now verified in Bing; few mentions on other sites |
| Bing Copilot | Fair | Now verified in Bing; no IndexNow |
| Perplexity | Poor | Relies on directory and review sites, where you're barely listed |

---

## Next Actions

### Owner, next
1. ~~Submit the sitemap and verify in Bing~~ (done).
2. Check the Google Business Profile: name, address, phone, hours and website; add real photos; keep asking for reviews.
3. Correct the Eka Care listing (hours: Mon–Sat 7:30 AM–8:30 PM, Sunday closed).
4. Create Practo, Justdial and Bajaj Finserv Health listings with identical details.
5. Create Facebook and YouTube pages (upload the clinic tour) and send the links so they can be added to `sameAs`.

### Needs clinic information
6. Lab director card and schema (R3); confirmed accreditation (R7); real doctor photos (R9); each doctor's experience and conditions treated; Google review count.

### Code, still open
7. Content-Security-Policy in report-only mode (R10); payment code lint (R16); link the homepage reviews to Google (R8).

**Expected score:** about 58–60 now that the code items are done and Bing is verified; 65+ once the listings and clinic information are in place. Brand authority builds over 2–3 months as listings and reviews accumulate.

---

## Appendix A: Pages Analyzed (Re-audit snapshot, before the follow-up fixes above)

| URL | Title | HTML | Words | Schema highlights | Open issues |
|---|---|---|---|---|---|
| / | Metro-City Diagnostics — Diagnostic Centre in Silchar — Trusted Pathology & Radiology Services | 273 KB | 1,781 | MedicalBusiness, WebSite, FAQPage | R5, R8, R12 |
| /services | Services — Pathology, Radiology, ECG & More | 94 KB | 249 | Organization | — |
| /services/lipid-profile | Lipid Profile Test — Test Fee, Prep & Timings | 94 KB | 479 | MedicalTest + Offer, FAQPage, BreadcrumbList | R4 |
| /services/mm-b2b-silver-health-package | MM B2B SILVER — Test Fee, Prep & Timings | 97 KB | 591 | MedicalTest + Offer, FAQPage, BreadcrumbList | R4 |
| /services/x-ray | X-Ray — Test Fee, Prep & Timings | 93 KB | 471 | MedicalTest, FAQPage, BreadcrumbList | R4 (price on request) |
| /doctors | Specialist Doctors in Silchar — Book an Appointment | 291 KB | 1,224 | IndividualPhysician ×19, MedicalClinic, ItemList, BreadcrumbList | R9, R12 |
| /about | About Metro-City Diagnostics — Meherpur, Silchar | 106 KB | 692 | Organization | R6, R7 |
| /contact | Contact Us & Location Directions — Birbal Bazar, Silchar | 96 KB | 522 | Organization | — |
| /book | Book a Test or Appointment Online — Pathology & Consultations | 66 KB | 254 | Organization | — |
| /gallery | Facility Wings & Imaging Suites Gallery | 76 KB | 249 | Organization | R15 |
| /privacy | Privacy Policy — Metro-City Diagnostics | 81 KB | 594 | — | R6 |
| /terms | Terms of Service — Metro-City Diagnostics | 79 KB | 570 | — | R6 |

All 12 pages: one H1, a canonical URL that matches the page, and alt text on every image.
Other checks: all 47 sitemap URLs return 200 · `/llms.txt` 200 · `/services/mm673|674|675` 308 → new URLs · http and non-www redirect to https://www.

## Appendix B: Sources
- Live `curl` checks of www.metrocitydiagnostics.com, 20 Dec 2026 (re-audit, after commits `8fcab4d`, `1078008`, `87675c5`, `0aa0e7c`, `08a57e3`)
- Brand-presence searches (baseline): [Eka Care listing](https://www.eka.care/doctor/alok-1745334955) · [Redcliffe Labs Silchar](https://redcliffelabs.com/silchar) · [Metropolis Silchar](https://www.metropolisindia.com/labs/assam/silchar) · [Bajaj Finserv Health: Silchar diagnostic centres](https://www.bajajfinservhealth.in/lab-tests/silchar/diagnostic-centers) · [Medinova Diagnostic Services](https://www.bajajfinservhealth.in/hospitals/cachar/medinova-diagnostic-services-birbal-bazar)
