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

---

## Remaining Issues

### High priority

**R1. Brand authority off the website (unchanged; the biggest gap)**
The only third-party listing found was [Eka Care](https://www.eka.care/doctor/alok-1745334955), and its hours are wrong. The clinic wasn't found on Practo, Justdial, Bajaj Finserv Health, Facebook, YouTube or Reddit. Competitors that show up in "best diagnostic centre in Silchar" searches: [Redcliffe Labs](https://redcliffelabs.com/silchar), [Metropolis](https://www.metropolisindia.com/labs/assam/silchar), [Medinova (Meherpur)](https://www.bajajfinservhealth.in/hospitals/cachar/medinova-diagnostic-services-birbal-bazar).
→ Create matching listings with the same address, phone and hours; correct Eka Care; set up Facebook and YouTube (upload the clinic tour video); add them to `SITE.social` so they appear in `sameAs`.

**R2. Search engines not verified**
The Google and Bing verification tokens in `defaultMetadata.verification` are empty strings. Bing feeds ChatGPT search and Copilot.
→ Verify in Bing Webmaster Tools and submit `https://www.metrocitydiagnostics.com/sitemap.xml` there and in Google Search Console.

**R3. No named medical authority**
No pathologist or lab director is named anywhere. This is the strongest trust signal missing for health content.
→ Add a "Lab Director" card with name, MD qualification and registration number, plus `Physician` schema.

### Medium priority

**R4. Service page meta descriptions are too short (new finding)**
They use the one-line test description, for example "Measures cholesterol and triglyceride levels." (45 characters on `/services/lipid-profile`, 43 on `/services/x-ray`). Search results and AI previews show almost nothing useful.
→ Generate the description from the answer-first intro (price, preparation, report time), cut to about 155 characters. This is a small code change.

**R5. Homepage meta description and title are too long (new finding)**
The description is 293 characters (Google shows about 155) and the title is 90 characters.
→ Shorten both. For example, title: "Metro-City Diagnostics — Diagnostic Centre in Silchar"; description: lead with tests, free home collection and hours.

**R6. Brand name repeated in some titles (new finding)**
`/about`, `/privacy` and `/terms` end with "— Metro-City Diagnostics | Metro-City Diagnostics", because the page title already includes the name and the site template adds it again.
→ Remove the name from those three page titles.

**R7. Accreditation and certifications not confirmed**
The NABL FAQ is hidden until confirmed. The About sidebar "Our Certifications" text ("…specialized Sonography Centres compliance…") is vague, and the homepage says "EQAS Standard Certified" with no proof. These were kept at the owner's request.
→ Once confirmed, state the real NABL/EQAS status with the provider name or certificate number.

**R8. Homepage reviews can't be verified**
The cards say "Verified Review" but don't link to Google, and one review is cut off ("My experience at Metro-City Di…").
→ Link the section to the Google Business Profile and replace the cut-off review.

**R9. Doctor portraits are AI illustrations**
The progress tracker notes that 16 avatars were generated, and the logo has C2PA "trainedAlgorithmicMedia" metadata.
→ Replace them with real photos as you get them.

**R10. No Content-Security-Policy**
This was held back on purpose: it needs allow-lists for Razorpay, the Google Maps embed and the inline JSON-LD scripts.
→ Add it in report-only mode first, then enforce it after a test payment.

### Low priority

- **R11. Organization schema repeated and duplicated:** the full `MedicalBusiness` block (with 9 `MedicalTest` entries) renders on every page, and some pages add a second `Organization` block with the same `@id`. Keep the full block on the homepage and put a slim reference on other pages.
- **R12. Heavy pages:** HTML is 273 KB on the homepage and 291 KB on `/doctors`, because the homepage is a client component and the full data is embedded. Converting `app/page.tsx` to a server component would improve LCP.
- **R13. Two favicon links:** `app/favicon.ico` is added automatically and `metadata.icons` adds it again. Remove the entry from `metadata.icons`.
- **R14. Placeholder Twitter handle:** `twitterHandle: '@metrocitydiag'` is marked as a placeholder. Remove it unless the account exists.
- **R15. Missing schema for media:** no `VideoObject` for the clinic tour and no `ImageGallery` on `/gallery`.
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
| Sitemap (47 URLs) | ✅ 0 non-200 |
| HTTPS, HSTS, www canonical, redirects | ✅ |
| Security headers | ⚠️ 4 of 5 (no CSP) |
| Meta description lengths | ⚠️ Too short on service pages, too long on the homepage (R4, R5) |
| Page weight | ⚠️ 273–291 KB on two pages |

### Schema & Structured Data (78/100, was 50)
- **Live:** `MedicalBusiness` (accurate geo, `hasMap`, `foundingDate`, opening hours), `WebSite`, `FAQPage` (homepage and 38 service pages), `IndividualPhysician` ×19 and `MedicalClinic` in an `ItemList`, `BreadcrumbList`, and `MedicalTest` with `Offer` prices.
- **Remaining:** the repeated and duplicate organization nodes (R11), `VideoObject` and `ImageGallery` (R15), and a `sameAs` list that only has Google links.

### Platform Optimization (30/100, was 22)
| Platform | Readiness | Main gap |
|---|---|---|
| Google AI Overviews | Good | Needs third-party confirmation of the business |
| Gemini | Fair | Depends on the Google Business Profile being complete and consistent |
| ChatGPT search | Poor | Not verified in Bing; few mentions on other sites |
| Bing Copilot | Poor | Not verified in Bing; no IndexNow |
| Perplexity | Poor | Relies on directory and review sites, where you're barely listed |

---

## Next Actions

### This week (owner)
1. Submit the sitemap in Google Search Console and Bing Webmaster Tools, and verify the site in Bing.
2. Correct the Eka Care listing (hours: Mon–Sat 7:30 AM–8:30 PM, Sunday closed).
3. Create Practo, Justdial and Bajaj Finserv Health listings with identical details.

### This week (code; can be done without new information)
4. Better service page meta descriptions (R4).
5. Shorter homepage title and description; remove the doubled brand name from titles (R5, R6).
6. Remove the duplicate favicon entry and the placeholder Twitter handle (R13, R14).
7. Add `VideoObject` and `ImageGallery` schema (R15).

### Needs clinic information
8. Lab director card and schema (R3); confirmed accreditation (R7); real doctor photos (R9); Google review count.

**Expected score after the owner actions and code items 4–7:** about 60–65 (Fair). Brand authority will keep building over the next 2–3 months as listings and reviews accumulate.

---

## Appendix A: Pages Analyzed (Re-audit)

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
