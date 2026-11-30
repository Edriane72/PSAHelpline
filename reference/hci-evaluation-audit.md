# HCI Evaluation & Testing Audit
## PSAHelpline UI/UX Frontend Redesign (`psahelpline.ph`)

| Metadata | Details |
| :--- | :--- |
| **Course / Project** | COMP 013 – Human-Computer Interaction (Culminating Project) |
| **Audited Artifact** | Implemented React + TypeScript + Tailwind frontend prototype (`/`, `/order`, `/track`, `/faqs`) |
| **Reference Specs** | [prd.md](./prd.md) · [architecture.md](./architecture.md) · [design.md](../design.md) · [design-roadmap.md](./design-roadmap.md) |
| **Baseline Comparison** | `original assets/` (read-only captures of legacy `psahelpline.ph`) |
| **Audit Scope** | Static & architectural HCI evaluation across 6 core principles + usability testing readiness |

---

## 1. Executive Summary & Pillar Scorecard

The redesigned prototype resolves all **9 baseline usability problems** documented in the COMP 013 proposal and is ready for structured heuristic evaluation and participant usability testing (`T1`–`T5`).

| HCI Principle | Readiness | Core Strength in Implementation | Key Watchpoint for Live Testing / Paper |
| :--- | :---: | :--- | :--- |
| **User-Centered Design** | **Strong** | Task-first homepage, persona-aligned flows (*Aldous*, *John*, *Lebron*), upfront fees/delays & International courier disclosure. | Confirm OFW & cash-payer participants notice disclosures without facilitator hints. |
| **Usability** | **Strong** | Linear 7-stage wizard with `Same as owner` auto-fill, `No middle name` toggle, `[Edit]` recovery, and 1-click sample tracking IDs. | In-memory draft resets on page reload/exit by design; DOB ≥ 18 age math is deferred. |
| **Interaction Design** | **Strong** | Clear affordances (`≥ 44px` controls, `48px` inputs), ~600ms demo loading feedback, locked payment radios mid-submit, reversible navigation. | `Exit request` uses native `window.confirm` instead of a custom styled dialog. |
| **Interface Design** | **Strong** | Cohesive light-mode green/navy/white system (`Figtree` + `Instrument Sans`), zero legacy slate/blue drift, clean 3+2 document cards, payment strip. | Logo/wordmark (`#84cc16`) relies on WCAG logotype exception on white; confirm `Certificate_Fan.png` specimen privacy before any public release. |
| **Usability Heuristics** | **Strong** | High coverage across all 10 Nielsen heuristics (especially Status Visibility, User Control, Error Prevention, Consistency). | Validate real participant error recovery speed (`T5`) and tracking comprehension (`T4`). |
| **Accessibility** | **Strong** | Native `<dialog>` inertness, skip links, opaque `3px` focus rings, `aria-describedby` error wiring, `prefers-reduced-motion`, table row headers. | Conduct live screen-reader (NVDA/VoiceOver) and 200% browser zoom verification. |

---

## 2. Principle-by-Principle HCI Audit

### 2.1 User-Centered Design (UCD)
**Evidence of Adherence:**
- **Persona Coverage:**
  - *Aldous (University Student / GCash):* Upfront pricing (`From ₱300.00` / `₱365.00` delivery) in *Before You Start*, visible 7-stage stepper with `← Back`, red `*` required signifiers, and working simulated GCash checkout.
  - *John (Cash Payer / Tech-Hesitant):* General headline covering all 5 certificates (fixing the Birth-Certificate-only baseline headline), clear Pilipinas Teleserv PSA authorization section replacing unreliable testimonials, explicit 4-step Over-the-Counter (7-Eleven / Palawan) instructions on Payment + 48-hour reminder on Confirmation, and high-contrast buttons.
  - *Lebron (OFW / Credit Card):* Explicit International self-arranged courier disclosure surfaced in 3 places—Homepage *Receiving Options* table + amber callout, Wizard `step 2 (Receiving)`, and Wizard `step 5 (Delivery)`—eliminating hidden courier surprises.
- **Honest System Framing:** Wizard exit control uses truthful **`Exit request`** wording (explicitly warning that entered details are not saved and will be cleared) instead of misleading *"Save and Exit"* copy, and prototype notices clearly distinguish simulated steps from live PSA processing.

**Testing Watchpoints & Limitations:**
- Verify during testing whether non-technical participants immediately understand the difference between *Branch pickup* (`From ₱300.00`) and *Home delivery* (`₱365.00`) without needing to open `View Details`.

---

### 2.2 Usability (Effectiveness, Efficiency, Learnability, Memorability)
**Evidence of Adherence:**
- **Effectiveness (Task Completion):** Complete end-to-end client-side flows cover all 5 benchmark tasks (`T1`–`T5`), with newly placed orders saved to `psa_submitted_orders_v1` so Confirmation's **Track this request** (`/track?ref=...`) immediately resolves live status.
- **Efficiency:**
  - Direct `Request` shortcuts on Homepage document cards pre-select the certificate via `/order?doc=<certificateType>`.
  - Step 4's *"My information is the same as the certificate owner"* checkbox auto-populates requester full name and DOB (when the event date is DOB).
  - Step 3's *"No middle name"* checkbox disables and clears Middle Name validation cleanly.
  - `/track` provides 1-click sample Reference Number pills (`SEED_ORDERS`) plus recent local order pills for rapid testing.
- **Error Recovery:** Clicking `[Edit]` on Step 7 (`Review`) jumps directly to Steps `0`, `2`, `3`, `4`, or `5` without discarding other entered values, and `Return to Review` re-validates all prior steps so edits that invalidate another step (e.g., changing certificate type or receiving method) route smoothly to the first step needing attention.

**Testing Watchpoints & Limitations:**
- Active wizard state is intentionally kept in memory (resets on refresh or exit) so sequential usability tasks (`T1` → `T2` → `T3`) start clean without stale drafts; document this intentional academic prototype trade-off in the ACM paper.
- Requester DOB validates non-empty date selection rather than computing exact 18+ age math.

---

### 2.3 Interaction Design (IxD)
**Evidence of Adherence:**
- **Clear Affordances & Target Sizing:** Primary CTAs (`#177E23` green), outlined secondary buttons (`#878787` visible border + dark navy label—fixing faded gray buttons), and interactive controls meet the `≥ 44×44px` target guideline (`48px` inputs/selects, `≥ 52px` accordion triggers).
- **Timely Feedback & Race-Condition Prevention:**
  - Demo Identity Verification (`step 6`) and Payment (`step 8`) display ~600ms loading states (`"Verifying (Demo)..."`, `"Processing demo payment…"`) with timer cleanup on unmount.
  - The payment `<fieldset>` is disabled while payment is processing so users cannot switch methods mid-submission and desync the saved receipt.
  - On `/track`, `searchedRef` is isolated from the editable `query` input so typing a new Reference Number does not prematurely mutate or re-announce a prior not-found alert.
- **Predictable Navigation:** Cross-route header anchor links (`/#documents`, `/#receiving`, `/#before-you-start`) scroll cleanly even when re-clicked or navigated from `/track` or `/faqs`, and the compact mobile menu constrains height (`max-h-[calc(100vh-4.5rem)] overflow-y-auto`) and auto-closes on navigation.

**Testing Watchpoints & Limitations:**
- `Exit request` currently triggers the browser's native `window.confirm` dialog; while accessible and reliable, a custom in-app `<dialog>` could improve visual continuity in future iterations.

---

### 2.4 Interface Design (UI)
**Evidence of Adherence:**
- **Cohesive Visual System (`design.md`):** Eliminates the legacy site's alternating dark/light theme clashes and mixed fonts. Enforces **Figtree (700)** display/section headings and **Instrument Sans (400/500/600)** body/UI text on a clean `#FFFFFF` / `#F6FFEA` / `#F8FAFC` light-mode hierarchy.
- **Purposeful Color Hierarchy:**
  - `#177E23` (`action-primary`) carries all in-page primary actions; `#1A8C27` (`brand-green`) highlights large readiness figures.
  - `#0E2FD2` (`brand-blue`) is strictly scoped to the homepage header `Start a Request` CTA and opaque `3px` `focus-visible` outlines—zero legacy `blue-[0-9]` or `slate-[0-9]` drift remains in `src/`.
- **Visual Clarity & Restraint:**
  - Open 3-column *Before You Start* readiness strip uses whitespace rather than heavy bordered boxes.
  - 5 illustrated document cards sit in a clean 3-over-2 centered grid on `#F6FFEA` with reserved space so SVG artwork never collides with buttons or text.
  - Hero certificate fan sits in a dedicated right grid column (`lg+`), paired with subtle translucent background bubbles and a `#426E0A` text backing.
  - **Convenient Payment Options** strip displays 7 recognizable PH payment channel logos (`QR Ph`, `Visa/Mastercard`, `GCash`, `Maya`, `7-Eleven`, `BancNet`, `Dragonpay`) cleanly above the footer.

**Testing Watchpoints & Limitations:**
- **Wordmark Hue on White:** The native `psahelpline-logo.svg` green (`#84cc16`) on white falls under the WCAG 1.4.3 logotype/brand exception; note this transparently if a heuristic reviewer checks logo contrast.
- **Hero Specimen Artwork:** `Certificate_Fan.png` was restored for sharpness over the blurred sanitized copy; per `design.md §11`, verify specimen details are fictional/approved before any public release outside COMP 013.

---

### 2.5 Usability Heuristics (Nielsen's 10 Heuristics Matrix)

| Heuristic | Rating | Implemented Evidence |
| :--- | :---: | :--- |
| **H1. Visibility of System Status** | **Pass** | Persistent 7-stage `Stepper` (`Step X of 7` + progress bar), inline eligibility banners on Step 1, ~600ms demo verification & payment states, and 5-stage `/track` milestone timeline. |
| **H2. Match Between System & Real World** | **Pass** | Plain-language labels covering all 5 PSA documents, authentic PH payment options (GCash, Maya, 7-Eleven, Palawan, QR Ph), and clear separation of PSA release delays vs. delivery timelines. |
| **H3. User Control & Freedom** | **Pass** | Universal `← Back` on Steps 1–8 preserving inputs, `[Edit]` jump-links + `Return to Review` on Step 7, `Exit request` with confirmation, and `Clear filters` on `/faqs`. |
| **H4. Consistency & Standards** | **Pass** | Unified light-mode palette, consistent `FormField` error layout, standardized `≥ 44px` controls, and consistent header/footer across all utility routes. |
| **H5. Error Prevention** | **Pass** | Red `*` required markers + `* Required field` legend, Death Certificate + `Myself` eligibility block, incompatible purpose reset on document change, and disabled payment radios during submission. |
| **H6. Recognition Rather Than Recall** | **Pass** | Upfront fees/eligibility/processing times on Homepage, dynamic payment instructions adjacent to each method, grouped Review summary cards, and clickable sample Reference IDs on `/track`. |
| **H7. Flexibility & Efficiency of Use** | **Pass** | Direct `/order?doc=...` shortcuts from Homepage cards/modals, `Same as certificate owner` auto-fill, `No middle name` toggle, and live keyword + category filtering on `/faqs`. |
| **H8. Aesthetic & Minimalist Design** | **Pass** | Focused `max-w-[780px]` wizard shell without marketing clutter, flat cards with generous 8px-rhythm whitespace, and zero synthetic testimonials or dead buttons. |
| **H9. Help Users Recognize, Diagnose & Recover from Errors** | **Pass** | Plain-language field-level error messages (e.g., exact PH mobile format example, 4-digit postal code prompt), top error summary banner, automatic focus to the first invalid control, and actionable not-found guidance on `/track`. |
| **H10. Help & Documentation** | **Pass** | Contextual `DocumentModal` requirements/IDs per certificate, upfront delay & international courier disclosures, searchable/categorized `/faqs`, and `(02) 8737-1111` support hotline. |

---

### 2.6 Accessibility Audit (WCAG 2.1 / 2.2 AA)
**Evidence of Adherence:**
- **Perceivable (Contrast & Non-Color Cues):**
  - Primary green button `#177E23` with white text ≈ **5.19:1**; hero `#426E0A` backing with white text ≈ **6.06:1**; body `#111C2D` and supporting `#43516A` exceed 4.5:1 on white and `#F6FFEA`.
  - Selected radio cards pair green borders with native checked radios and explicit `Selected` badges; errors/warnings/success states always pair color with icons and text.
  - Decorative illustrations (`Certificate_Fan.png`, document SVGs, hero bubbles) use `alt=""` or `aria-hidden="true"`.
- **Operable (Keyboard, Focus & Motion):**
  - Skip links (`Skip to main content` → `#main-content`) on `Layout` and `OrderFlowPage`.
  - Opaque `3px` `#0E2FD2` `focus-visible` outline with `!important` `2px` white separation (`src/index.css`), plus `.focus-on-dark` variant.
  - Native `<dialog>` + `showModal()` in `DocumentModal` ensures top-layer background inertness, `Escape` dismissal, body scroll lock, and explicit focus restoration to the captured `triggerElement`.
  - StrictMode-safe `prevStepRef` focus transfer to step `<h1>` headings on wizard transitions; focus-to-first-invalid-control on validation failures (`/order` and `/track`); focus return to `#faq-search-input` on FAQ clear actions.
  - Focusable horizontal scroll region (`tabIndex={0}`, `role="region"`) on the Receiving Options table; `@media (prefers-reduced-motion: reduce)` honored in both CSS and JS hash scrolling.
- **Understandable & Robust (Semantics & ARIA):**
  - Proper HTML5 landmarks (`header`, `nav`, `main`, `footer`), `<th scope="col">` / `<th scope="row">` table semantics, and document-specific `aria-label`s on repeated `Request` / `View Details` controls.
  - `aria-required`, `aria-invalid`, and `aria-describedby` wired across `FormField` inputs and all custom radio/checkbox groups (Steps 0–8).
  - FAQ accordion panels stay mounted with `hidden={!isOpen}` so `aria-controls` always resolves in both states.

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
| **T2** | John | `/` | Request a Marriage Certificate for yourself, select Over-the-Counter (7-Eleven / Palawan), and read the cash payment instructions. | Views OTC instructions on Step 8 and completes checkout with 48-hour OTC reminder. |
| **T3** | Lebron | `/` | Check international delivery requirements for a CENOMAR and determine if courier shipping is included. | Correctly identifies self-arranged courier requirement from Homepage or Step 2/5 without digging through FAQ. |
| **T4** | All | `/track` (or Confirmation) | Track the order just placed in `T1` (or `PSA-2026-104821`) and identify its current stage. | Reads active milestone stage (`Order Placed` or `Out for Delivery / Ready for Pickup`). |
| **T5** | All | `/order` (Step 7 Review) | Edit a misspelled name or delivery address from Review without losing other entered details. | Uses `[Edit]` → updates field → clicks `Return to Review` with all other data preserved. |

### 3.2 "Before vs. After" Evidence Checklist
Pair baseline screenshots from `original assets/` against live prototype captures at `1440×900` and `1280×800`:
- [ ] **Homepage Hero & Value Proposition:** Birth-only legacy hero vs. 5-certificate green hero + upfront *Before You Start* metrics.
- [ ] **Document Discovery:** Legacy unclear top links vs. 5 illustrated document cards + `DocumentModal`.
- [ ] **International Disclosure:** Legacy misleading international copy vs. explicit amber self-arranged courier callout (Homepage + Step 2 + Step 5).
- [ ] **Multi-Step Form & Validation:** Legacy unmarked fields without stepper/back vs. 7-stage green stepper, red `*` markers, error summary, and `← Back`.
- [ ] **Payment & Tracking:** Legacy broken GCash GLife link vs. working 6-method Payment instructions, **Convenient Payment Options** strip, and 5-stage `/track` timeline.
