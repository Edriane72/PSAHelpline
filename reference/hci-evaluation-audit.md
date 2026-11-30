# HCI Evaluation & Testing Audit
## PSAHelpline UI/UX Frontend Redesign (`psahelpline.ph`)

| Metadata | Details |
| :--- | :--- |
| **Course / Project** | COMP 013 – Human-Computer Interaction (Culminating Project) |
| **Audited Artifact** | Implemented React + TypeScript + Tailwind frontend prototype (`/`, `/order`, `/track`, `/faqs`) |
| **Reference Specs** | [prd.md](./prd.md) · [architecture.md](./architecture.md) · [design.md](../design.md) · [design-roadmap.md](./design-roadmap.md) |
| **Baseline Comparison** | `original assets/` (read-only captures of legacy `psahelpline.ph`) |
| **Audit Scope** | Complete static & architectural HCI evaluation across 6 core principles + usability testing readiness |

---

## 1. Executive Summary & Pillar Scorecard

The redesigned prototype resolves all **9 baseline usability problems** documented in the COMP 013 proposal and incorporates full client-side draft persistence (`psa_order_draft_v1`), submitted order tracking (`psa_submitted_orders_v1`), complete payment-channel parity across landing and checkout, and WCAG 2.1/2.2 AA accessibility patterns.

| HCI Principle | Readiness | Core Strength in Implementation | Key Watchpoint for Live Testing / Paper |
| :--- | :---: | :--- | :--- |
| **User-Centered Design** | **Strong** | Task-first homepage with clickable hero certificate links, persona-aligned flows (*Aldous*, *John*, *Lebron*), upfront fees/delays, International courier disclosures, and clear demo-only payment warnings. | Confirm OFW & cash-payer participants notice disclosures without facilitator hints. |
| **Usability** | **Strong** | Linear 7-stage wizard with auto-saved browser progress (`Save and Exit` + `Start fresh`), `Same as owner` auto-fill, `No middle name` toggle, 18+ requester age validation, `[Edit]` recovery, and 1-click sample tracking IDs. | Remind sequential testers to click **Start fresh** if a prior task was abandoned mid-wizard. |
| **Interaction Design** | **Strong** | Clear affordances (`≥ 44px` controls, `48px` inputs), ~600ms demo loading feedback, locked payment radios & exit controls mid-submit, reversible navigation, and styled native `<dialog>` confirmations for `Start fresh` and `?doc=` replacement. | Confirm smooth keyboard & mouse transitions during participant testing. |
| **Interface Design** | **Strong** | Cohesive light-mode green/navy/white system (`Figtree` + `Instrument Sans`), zero legacy slate/blue drift, sweeping translucent hero waves under a protective `#426E0A` text scrim, 3+2 document cards, and 7-logo payment strip matching Step 8 checkout. | Native `#84cc16` wordmark relies on WCAG logotype exception on white; confirm `Certificate_Fan.png` specimen details are fictional/approved before any public release beyond COMP 013. |
| **Usability Heuristics** | **Strong** | Full coverage across all 10 Nielsen heuristics, including prerequisite restoration guards, honest storage-error fallback alerts, and explicit non-real-payment safety notices. | Validate real participant error recovery speed (`T5`) and tracking comprehension (`T4`). |
| **Accessibility** | **Strong** | Native `<dialog>` inertness, skip links, opaque `3px` focus rings, `aria-describedby` error wiring across all controls, always-mounted `hidden` FAQ panels on both `/` and `/faqs`, `prefers-reduced-motion`, and table row headers. | Conduct live screen-reader (NVDA/VoiceOver) and 200% browser zoom verification. |

---

## 2. Principle-by-Principle HCI Audit

### 2.1 User-Centered Design (UCD)
**Evidence of Adherence:**
- **Persona Coverage:**
  - *Aldous (University Student / GCash):* Upfront pricing (`From ₱300.00` / `₱365.00` delivery) in *Before You Start*, direct clickable certificate links right in the hero subheadline (`Birth`, `Marriage`, `Death`, `CENOMAR`, `CENODEATH` → `/order?doc=...`), visible 7-stage stepper with `← Back`, red `*` required signifiers, and working simulated GCash checkout.
  - *John (Cash Payer / Tech-Hesitant):* General headline covering all 5 certificates (fixing the Birth-Certificate-only baseline headline), clear Pilipinas Teleserv PSA authorization section with the PSA seal replacing unreliable testimonials, explicit Over-the-Counter (7-Eleven / Palawan / Bayad Center / Dragonpay) example steps on Step 8 + Confirmation, and high-contrast buttons.
  - *Lebron (OFW / Credit Card):* Explicit International self-arranged courier disclosure surfaced in 3 places—Homepage *Receiving Options* table + amber callout, Wizard `step 2 (Receiving)`, and Wizard `step 5 (Delivery)`—eliminating hidden courier surprises.
- **Safety & Honest Framing:**
  - All 7 payment channels advertised in the Homepage **Convenient Payment Options** strip (`QR Ph`, `Visa/Mastercard`, `GCash`, `Maya`, `7-Eleven`, `BancNet`, `Dragonpay`) appear with matching logos and instructions in Step 8 checkout.
  - Over-the-counter checkout instructions, the Confirmation reminder, and `faq-3` explicitly label steps as **demo examples** and warn users **not to take any demo Reference Number to a real payment partner or make any real payment**.
  - When `localStorage` is unavailable, `OrderFlowPage` replaces the auto-save notice with an honest amber `role="alert"` warning (`draftStorageError`).

**Testing Watchpoints:**
- Verify during testing whether non-technical participants immediately distinguish *Branch pickup* (`From ₱300.00`) from *Home delivery* (`₱365.00`) before entering `/order`.

---

### 2.2 Usability (Effectiveness, Efficiency, Learnability, Memorability)
**Evidence of Adherence:**
- **Effectiveness (Task Completion):** Complete end-to-end client-side flows cover all 5 benchmark tasks (`T1`–`T5`), with newly placed orders saved to `psa_submitted_orders_v1` so Confirmation's **Track this request** (`/track?ref=...`) immediately resolves live status.
- **Progress Persistence & Safe Recovery:**
  - Active `{ draft, step }` progress is automatically saved in `localStorage` (`psa_order_draft_v1`), allowing users to click **Save and Exit** or refresh without losing work, and automatically cleared upon order confirmation.
  - A `≥ 44px` **Start fresh** button lets users or facilitators reset saved progress cleanly in one step.
  - Clicking a different `/order?doc=<type>` shortcut when a draft already exists asks for confirmation before overwriting saved progress.
  - Restored drafts undergo prerequisite validation (`findFirstInvalidStep`), clamping corrupt/incomplete saved drafts back to the earliest invalid step so users can never land on Payment with missing fields.
- **Efficiency Shortcuts:**
  - Clickable hero certificate links and document card `Request` buttons pre-select the certificate.
  - Step 4's *"My information is the same as the certificate owner"* checkbox auto-populates requester full name and DOB (when the event date is DOB).
  - Step 3's *"No middle name"* checkbox disables and clears Middle Name validation cleanly.
  - `/track` provides 1-click sample Reference Number pills (`SEED_ORDERS`) plus recent local order pills.

**Testing Watchpoints & Limitations:**
- Requester DOB enforces both valid `YYYY-MM-DD` calendar dates and exact `≥ 18` years old eligibility (`isAtLeast18`).
- Because active progress auto-saves in `localStorage`, facilitators running sequential tasks should remind testers to click **Start fresh** if a prior task was abandoned mid-wizard.

---

### 2.3 Interaction Design (IxD)
**Evidence of Adherence:**
- **Clear Affordances & Target Sizing:** Primary CTAs (`#177E23` green), outlined secondary buttons (`#878787` visible border + dark navy label), and interactive controls meet the `≥ 44×44px` target guideline (`48px` inputs/selects, `≥ 52px` accordion triggers, `≥ 44px` footer links & FAQ/tracking chips).
- **Timely Feedback & Race-Condition Prevention:**
  - Demo Identity Verification (`step 6`) and Payment (`step 8`) display ~600ms loading states (`"Verifying (Demo)..."`, `"Processing demo payment…"`) with timer cleanup on unmount.
  - During payment processing, the payment `<fieldset>`, **Back**, **Pay**, **Save and Exit**, and **Start fresh** controls are all disabled so state cannot mutate mid-submission.
  - On `/track`, `searchedRef` is isolated from the live `query` input so typing a new Reference Number does not mutate or re-announce a prior not-found alert.
- **Predictable Navigation:** Cross-route header anchor links (`/#documents`, `/#receiving`, `/#before-you-start`) scroll cleanly even when re-clicked or navigated from `/track` or `/faqs`, and the compact mobile menu constrains height (`max-h-[calc(100vh-4.5rem)] overflow-y-auto`) and auto-closes on logo or route navigation.

**Testing Watchpoints & Limitations:**
- Both `Start fresh` and `?doc=` draft-replacement prompts now use a styled, top-layer native `<dialog>` with `Escape`/outside-bounds backdrop dismissal and focus restoration to the triggering button when still mounted, falling back to the active step heading when the trigger is removed or absent (such as confirming `Start fresh` on Step 0 or closing a `?doc=` prompt; zero `window.confirm` browser alerts remain).

---

### 2.4 Interface Design (UI)
**Evidence of Adherence:**
- **Cohesive Visual System (`design.md`):** Eliminates the legacy site's alternating dark/light theme clashes and mixed fonts. Enforces **Figtree (700)** headings and **Instrument Sans (400/500/600)** body/UI text on a clean `#FFFFFF` / `#F6FFEA` / `#F8FAFC` light-mode hierarchy.
- **Purposeful Color Hierarchy:**
  - `#177E23` (`action-primary`) carries all in-page primary actions; `#1A8C27` (`brand-green`) highlights large readiness figures.
  - `#0E2FD2` (`brand-blue`) is strictly scoped to the homepage header `Start a Request` CTA and opaque `3px` `focus-visible` outlines—zero legacy `blue-[0-9]` or `slate-[0-9]` drift remains in `src/`.
- **Visual Clarity & Brand Continuity:**
  - White sticky header pairs the circular PSA seal (`psa-logo.png`) beside the natural-aspect-ratio `PSAHelpline.ph` wordmark (`psahelpline-logo.svg`).
  - Hero features sweeping translucent SVG waves layered *beneath* the protective `#426E0A` text scrim, a dedicated right column for sharp `Certificate_Fan.png`, open 3-column *Before You Start* readiness stats, 3-over-2 centered document cards on `#F6FFEA`, and a 7-logo **Convenient Payment Options** strip matched inside Step 8 checkout.

**Testing Watchpoints & Limitations:**
- **Wordmark Hue on White:** Native `#84cc16` on white falls under the WCAG 1.4.3 logotype/brand exception; note this transparently if a heuristic reviewer audits logo contrast.
- **Hero Specimen Artwork:** Verify `Certificate_Fan.png` specimen details are fictional/approved before any public release outside COMP 013 (`design.md §11`).

---

### 2.5 Usability Heuristics (Nielsen's 10 Heuristics Matrix)

| Heuristic | Rating | Implemented Evidence |
| :--- | :---: | :--- |
| **H1. Visibility of System Status** | **Pass** | Persistent 7-stage `Stepper` (`Step X of 7` + progress bar), auto-save/storage-error status banner, inline eligibility banners, ~600ms demo verification & payment states, and 5-stage `/track` milestone timeline. |
| **H2. Match Between System & Real World** | **Pass** | Plain-language labels covering all 5 PSA documents, authentic PH payment channels with logos (QR Ph, Visa/Mastercard, GCash, Maya, 7-Eleven, BancNet, Dragonpay), and clear separation of PSA release delays vs. delivery timelines. |
| **H3. User Control & Freedom** | **Pass** | Universal `← Back` on Steps 1–8, `[Edit]` jump-links + `Return to Review`, **Save and Exit** preserving browser progress, **Start fresh** reset, `?doc=` overwrite confirmation, and `Clear filters` on `/faqs`. |
| **H4. Consistency & Standards** | **Pass** | Unified light-mode green/navy/white palette, consistent `FormField` error layout, standardized `≥ 44px` controls, and consistent header/footer across routes. |
| **H5. Error Prevention** | **Pass** | Red `*` required markers + `* Required field` legend, Death Certificate + `Myself` eligibility block, incompatible purpose reset on document change, strict `YYYY-MM-DD` date + `PICKUP_BRANCHES` membership checks, prerequisite validation before restore/payment, and disabled controls during payment submission. |
| **H6. Recognition Rather Than Recall** | **Pass** | Upfront fees/eligibility/processing times on Homepage, payment logos + dynamic instructions adjacent to each method, grouped Review summary cards, and clickable sample Reference IDs on `/track`. |
| **H7. Flexibility & Efficiency of Use** | **Pass** | Clickable hero certificate links + document card `/order?doc=...` shortcuts, `Same as certificate owner` auto-fill, `No middle name` toggle, and live keyword + category filtering on `/faqs`. |
| **H8. Aesthetic & Minimalist Design** | **Pass** | Focused `max-w-[780px]` wizard shell, open *Before You Start* & *How It Works* layouts avoiding repetitive bordered card grids, and zero synthetic testimonials or dead buttons. |
| **H9. Help Users Recognize, Diagnose & Recover from Errors** | **Pass** | Plain-language field-level error messages, top error summary banner, automatic focus to the first invalid control (`/order` and `/track`), long-word wrapping on not-found alerts, and actionable recovery links. |
| **H10. Help & Documentation** | **Pass** | Contextual `DocumentModal` requirements/IDs per certificate, upfront delay & international courier disclosures, searchable/categorized `/faqs`, and `(02) 8737-1111` support hotline. |

---

### 2.6 Accessibility Audit (WCAG 2.1 / 2.2 AA)
**Evidence of Adherence:**
- **Perceivable (Contrast & Non-Color Cues):**
  - Primary green button `#177E23` with white text ≈ **5.19:1**; hero `#426E0A` text scrim sits *above* decorative SVG waves so white hero copy maintains ≥ 4.5:1 across mobile and desktop; body `#111C2D` and supporting `#43516A` exceed 4.5:1 on white and `#F6FFEA`.
  - Selected radio cards pair green borders with native checked radios and explicit `Selected` badges; errors/warnings/success states always pair color with icons and text.
  - Decorative illustrations (`Certificate_Fan.png`, document SVGs, hero SVG waves) use `alt=""` or `aria-hidden="true"`.
- **Operable (Keyboard, Focus & Motion):**
  - Skip links (`Skip to main content` → `#main-content`) on `Layout` and `OrderFlowPage`.
  - Opaque `3px` `#0E2FD2` `focus-visible` outline with `!important` `2px` white separation (`src/index.css`), plus `.focus-on-dark` variant.
  - Native `<dialog>` + `showModal()` in `DocumentModal` ensures top-layer background inertness, `Escape` dismissal, body scroll lock, and explicit focus restoration to the captured `triggerElement`.
  - StrictMode-safe `prevStepRef` focus transfer to step `<h1>` headings on wizard transitions; focus-to-first-invalid-control on validation failures (`/order` and `/track`); focus return to `#faq-search-input` on FAQ clear actions.
  - Focusable horizontal scroll region (`tabIndex={0}`, `role="region"`) on the Receiving Options table; `@media (prefers-reduced-motion: reduce)` honored in both CSS and JS hash scrolling.
- **Understandable & Robust (Semantics & ARIA):**
  - Proper HTML5 landmarks (`header`, `nav`, `main`, `footer`), `<th scope="col">` / `<th scope="row">` table semantics, and document-specific `aria-label`s on repeated `Request` / `View Details` controls.
  - `aria-required`, `aria-invalid`, and `aria-describedby` wired across `FormField` inputs and all custom radio/checkbox groups (Steps 0–8).
  - FAQ accordion panels stay mounted with `hidden={!isOpen}` on **both** `HomePage.tsx` and `HelpFaqsPage.tsx` so `aria-controls` always resolves in both collapsed and expanded states.

**Live Verification Still Needed Before Paper Submission:**
- [ ] Screen-reader walkthrough (NVDA on Windows or VoiceOver on macOS) across `/`, `DocumentModal`, `/order` validation, `/track`, and `/faqs`.
- [ ] Browser zoom test at **200%** across `1440px`, `1280px`, `1024px`, `768px`, and `375px` viewports to confirm zero text clipping or horizontal page overflow.

---

## 3. Evaluation & Usability Testing Protocol (COMP 013 Paper)

### 3.1 Benchmark Usability Tasks (`T1`–`T5`)
Facilitators (**Cruz** & **Cusipag**) should run participants sequentially on the live prototype (`npm run preview`) and record **Task Completion (Pass/Fail)**, **Time on Task (sec)**, **Error Count**, **Assistance Needed**, **SEQ (1–7)** after each task, and **SUS (0–100)** at session end:

| Task | Persona | Starting Route | Task Prompt Summary | Verification Criterion |
| :---: | :--- | :--- | :--- | :--- |
| **T1** | Aldous | `/` | Find the cost of a Birth Certificate and complete a self-request for Home Delivery paid via GCash. | Reaches Confirmation (`step 9`) with `PSA-2026-XXXXXX` Reference ID and `₱365.00` total. |
| **T2** | John | `/` | Request a Marriage Certificate for yourself, select Over-the-Counter (7-Eleven / Palawan), and read the cash payment instructions. | Views OTC example instructions on Step 8 and completes checkout with OTC demo reminder. |
| **T3** | Lebron | `/` | Check international delivery requirements for a CENOMAR and determine if courier shipping is included. | Correctly identifies self-arranged courier requirement from Homepage or Step 2/5 without digging through FAQ. |
| **T4** | All | `/track` (or Confirmation) | Track the order just placed in `T1` (or `PSA-2026-104821`) and identify its current stage. | Reads active milestone stage (`Order Placed` or `Out for Delivery / Ready for Pickup`). |
| **T5** | All | `/order` (Step 7 Review) | Edit a misspelled name or delivery address from Review without losing other entered details. | Uses `[Edit]` → updates field → clicks `Return to Review` with all other data preserved. |

### 3.2 "Before vs. After" Evidence Checklist
Pair baseline screenshots from `original assets/` against live prototype captures at `1440×900` and `1280×800`:
- [ ] **Homepage Hero & Value Proposition:** Birth-only legacy hero vs. 5-certificate green hero with clickable links, organic waves, crisp certificate fan, and open *Before You Start* metrics.
- [ ] **Document Discovery:** Legacy unclear top links vs. 5 illustrated document cards + `DocumentModal`.
- [ ] **International Disclosure:** Legacy misleading international copy vs. explicit amber self-arranged courier callout (Homepage + Step 2 + Step 5).
- [ ] **Multi-Step Form, Persistence & Validation:** Legacy unmarked fields without stepper/back vs. 7-stage green stepper, browser auto-save + `Save and Exit` / `Start fresh`, red `*` markers, error summary, and `← Back`.
- [ ] **Payment & Tracking:** Legacy broken GCash GLife link vs. 7-channel **Convenient Payment Options** strip, Step 8 payment logos & demo instructions, and 5-stage `/track` timeline.
