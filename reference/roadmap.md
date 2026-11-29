# Project Build Roadmap (3-Day Execution Plan)
## PSAHelpline UI/UX Frontend Redesign (`psahelpline.ph`)

| Metadata | Details |
| :--- | :--- |
| **Course / Project** | COMP 013 – Human-Computer Interaction (Culminating Project) |
| **Companion Specs** | [prd.md](./prd.md) · [architecture.md](./architecture.md) · [scope-audit.md](./scope-audit.md) |
| **Tech Stack** | React 18+ (Vite) · TypeScript (`strict: true`) · Tailwind CSS (unified light mode) |
| **Scope Target** | ~12–14 files · 4 routes (`/`, `/order`, `/track`, `/faqs`) · 100% client-side |
| **Hard Boundary** | `original assets/` is strictly **read-only, isolated, and gitignored** (never imported or included in `tsconfig.json`/Vite builds) |

---

## Team Ownership & ACM Paper Handoffs

| Track | Leads | Primary Responsibilities |
| :--- | :--- | :--- |
| **Technical Implementation** | **Bea, Edriane Josh M.** · **Plotado, Jan Haji E.** | Vite/TS/Tailwind scaffold, data contracts, Homepage, `/order` wizard, `/track`, `/faqs`, accessibility QA, and production build. |
| **HCI Documentation & Evaluation** | **Cruz, Joriz Ben Kurt M.** · **Cusipag, Julian Lawrence M.** | Baseline "Before" audit (`original assets/`), ACM HCI paper authoring, heuristic checklist, usability test facilitation (`T1`–`T5`), and "Before vs. After" analysis. |

### Pre-Flight Decisions (Confirmed)
All pre-flight stack, visual, and pricing decisions are locked for implementation:
- [x] **UI Framework:** React 18+ (via Vite) + TypeScript (`strict: true`) + Tailwind CSS.
- [x] **Routing & Icons:** `react-router-dom` (v6+) and `lucide-react`.
- [x] **Typography:** `Inter` sans-serif across all screens.
- [x] **Primary Brand Accent:** Deep blue (`blue-700` / `blue-800`, WCAG AA ≥ 4.5:1 on white).
- [x] **Certificate Unit Fees:** Birth / Marriage / Death (`₱365.00` Home Delivery, E-Certificate, or International base + self-arranged courier; `₱300.00` Branch Pickup); CENOMAR / CENODEATH (`₱420.00` Home Delivery, E-Certificate, or International base + self-arranged courier; `₱355.00` Branch Pickup).

---

## Day 1 / Phase 1 — Scaffold, Contracts, Mock Data & Homepage

**Goal:** Establish a clean TypeScript + Tailwind foundation and ship the complete 8-section redesigned Homepage so baseline vs. redesigned landing comparisons can begin immediately.

### Slice 1A — Repo Scaffold & Boundary Isolation
- **Depends on:** Pre-flight team sign-off.
- [ ] Initialize Vite + React 18 + TypeScript (`strict: true`) + Tailwind CSS in project root.
- [ ] Configure `.gitignore` to exclude `original assets/`, `node_modules/`, and `dist/`.
- [ ] Configure `tsconfig.json` (`strict: true`, `include: ["src"]`) so `original assets/` and `reference/` are excluded from compilation.
- [ ] Configure `src/index.css` with unified light-mode base styles (`bg-slate-50`, single font family, visible `focus-visible` outlines).
- [ ] Wire 4 routes in `src/App.tsx` (`/`, `/order`, `/track`, `/faqs`) with placeholder pages (`OrderProvider` is added in Slice 2A).

### Slice 1B — Data Contracts & Mock Data
- **Depends on:** Slice 1A.
- [ ] Author `src/types.ts` with all locked interfaces (`CertificateType`, `RequesterRelationship`, `ReceivingMethod`, `PaymentMethod`, `PersonName`, `CertificateDetails`, `ContactInfo`, `DeliveryInfo`, `OrderDraft`, `TrackingStageIndex`, `SubmittedOrder`).
- [ ] Author `src/mockData.ts` containing:
  - 5 PSA certificates (descriptions, unit fees, eligibility notes, requirements for `DocumentModal`, purposes).
  - 4 receiving options (timelines, availability, upfront international self-arranged courier disclosure, static 3-branch list).
  - 6 payment methods with dynamic method-specific instructions (Card, GCash, Maya, QR PH, Online Banking, OTC 7-Eleven / Palawan).
  - Categorized FAQ dataset (covering Ordering, Payments, Delivery & Pickup, International, ID Verification, Delays).
  - `TRACKING_STAGES` (shared 5-stage constant) and `SEED_ORDERS` (3–4 sample Reference IDs across different stages).

### Slice 1C — Layout Shell, Modal & Homepage (`/`)
- **Depends on:** Slice 1B.
- [ ] Build `src/components/Layout.tsx`: persistent global Header (`PSAHelpline.ph`, nav links `Services`, `Fees & Delivery`, `Requirements`, `Help & FAQs`, `Track Application`, high-contrast `Start a Request` CTA) + consistent Footer + centered desktop-first container (`max-w-5xl`).
- [ ] Build `src/components/DocumentModal.tsx`: accessible modal showing eligibility, valid IDs, fee, and processing time when clicking `View Details →` on any document card.
- [ ] Build `src/pages/HomePage.tsx` implementing all 8 wireframe sections with anchor IDs and a ~5-line `useEffect` on `location.hash` so header anchor links (`/#documents`, `/#receiving`, `/#before-you-start`, `/#need-help`) scroll cleanly when navigated from `/track` or `/faqs`:
  1. Hero (*"Request a PSA certificate online"* covering all 5 docs + `Start a new request` & `Track an application`).
  2. *Before You Start* (`#before-you-start`: 18+ & authorized, starting fee, typical processing time).
  3. *Choose a Document* (`#documents`: 5 cards with `View Details →` modal + direct `Request this document` link to `/order?doc=<certificateType>`).
  4. *Receiving Options* (`#receiving`: 4-row comparison table with explicit International self-arranged courier disclosure).
  5. *How It Works* (4-step overview + upfront common PSA delay notice).
  6. *Authorized & Secure* (Pilipinas Teleserv PSA authorization + privacy protection — zero fake testimonials).
  7. *FAQ Preview* (`#faqs`: top accordion items + `View all FAQs →` link to `/faqs`).
  8. *Need Help?* (`#need-help`: Track Application card, Support hotline `(02) 8737-1111` Mon–Sat 8:00 AM–5:00 PM, Help Center card).

### Phase 1 Exit Gate & Docs Handoff
- [ ] **Build Gate:** `npx tsc --noEmit` passes with **0 errors**.
- [ ] **Functional Gate:** All 8 homepage sections render cleanly at `1440×900` and `1280×800`; all header anchor links scroll to targets; `DocumentModal` opens/closes cleanly for all 5 certificates; zero dead links or console errors.
- [ ] **ACM Paper Handoff (Tech → Docs):** Share Day 1 Homepage preview with **Cruz** & **Cusipag** to capture "After" Homepage screenshots and draft the Problem #1, #2, #3, #5, #7, #8, and #9 redesign comparisons.

---

## Day 2 / Phase 2 — Ordering Wizard (`step: 0..9`), Validation & Persistence

**Goal:** Deliver the complete single-route `/order` wizard with clear progress feedback, submit-time validation, `[Edit]` recovery, simulated verification/payment states, and `localStorage` persistence for submitted orders.

### Slice 2A — State Context & Reusable Wizard Primitives
- **Depends on:** Phase 1 Gate.
- [ ] Build `src/context/OrderContext.tsx` and wrap `<App />` with `OrderProvider`:
  - In-memory `OrderDraft` via `useState` + `updateOrder(patch)` + `resetOrder()` (no draft `localStorage` persistence so tasks `T1`–`T5` always start fresh).
  - ~10-line `localStorage` helper under key `psa_submitted_orders_v1` (`saveSubmittedOrder`, `getSubmittedOrders`).
- [ ] Build `src/components/Stepper.tsx`: 7-stage horizontal progress indicator (`Document` → `Requester` → `Receiving` → `Details` → `Delivery & Verification` → `Review` → `Payment`) with `Step X of 7` readout and completed/active/upcoming states.
- [ ] Build `src/components/FormField.tsx`: consistent label + red `*` required signifier (`aria-required="true"`) + inline error display (`role="alert"`).

### Slice 2B — Selection Steps (`step: 0..2`)
- **Depends on:** Slice 2A.
- [ ] Build `OrderFlowPage.tsx` shell with focused Wizard Header (`PSAHelpline.ph` + `Save and Exit` confirmation calling `resetOrder()` and navigating to `/`), `Stepper`, `← Back` / `Continue` footer, and plain `step` index state (`0..9`).
- [ ] **Step 0 — Document Selection:** 5 certificate radio cards with descriptions & starting fees; on `/order` mount, call `resetOrder()` and apply `?doc=<certificateType>` pre-selection if present.
- [ ] **Step 1 — Requester & Eligibility:** 6 relationship options (`Myself`, `My child`, `My mother`, `My father`, `My spouse`, `Someone else`) with inline eligibility banner (blocks invalid combos like Death Certificate for `Myself` and displays 18+/authorization guidance).
- [ ] **Step 2 — Receiving Option:** 4 fulfillment radio cards (`Home delivery`, `Branch pickup`, `E-certificate`, `International`) showing per-copy pricing and an amber upfront International self-arranged courier callout.

### Slice 2C — Details, Contact, Delivery & Demo Verification (`step: 3..6`)
- **Depends on:** Slice 2B. *(Note: split step views into `src/pages/order/` only if `OrderFlowPage.tsx` exceeds ~350 lines.)*
- [ ] **Step 3 — Certificate Details (Shared Form):** Owner Name (`First`, `Middle` + `No middle name` checkbox, `Last`), Sex at birth, dynamically labeled Event Date & Event Place, Purpose, Copies (`1–5`), plus lightweight conditional fields (`fatherName`/`motherMaidenName` for Birth; `spouseName` for Marriage).
- [ ] **Step 4 — Contact Info:** `My information is the same as the certificate owner` auto-fill checkbox, Requester Full Name, Mobile Number, Email, Date of Birth.
- [ ] **Step 5 — Delivery Details (Lightweight Variants):**
  - *Home delivery:* plain text inputs (`House/Street`, `Barangay`, `City/Municipality`, `Province`, `Postal Code`).
  - *Branch pickup:* static 3-branch `<select>`.
  - *E-certificate:* read-only confirmation of recipient email.
  - *International:* Destination Country text input + self-arranged courier acknowledgment checkbox.
- [ ] **Step 6 — Identity Verification (Inline Demo Card):** Explains ID + camera requirements; clicking `Begin Verification` runs a ~600ms `"Verifying (Demo)..."` state and flips `isVerified = true` with a green `✓ Identity Verified (Demo)` banner unlocking `Continue`.

### Slice 2D — Review, Simulated Payment & Confirmation (`step: 7..9`)
- **Depends on:** Slice 2C.
- [ ] **Step 7 — Review Your Request:** Summary cards (*Document & Receiving*, *Certificate Details*, *Contact & Delivery*, *Fee Breakdown* computed inline as `unitPrice × copies`) with `[Edit]` links jumping directly to `step 0 (Document)`, `step 2 (Receiving)`, `step 3 (Details)`, `step 4 (Contact)`, or `step 5 (Delivery)` while preserving all other data (plus a `Return to Review` shortcut when editing), and two required agreement checkboxes.
- [ ] **Step 8 — Payment (Simulated):** Displays Amount Due, 6 payment method radios (Card, GCash, Maya, QR PH, Online Banking, OTC 7-Eleven / Palawan), dynamic instructions panel updating per selection, and `Pay ₱XXX.00` button with ~600ms simulated processing spinner.
- [ ] **Step 9 — Confirmation (Request Received):** On payment completion, save `SubmittedOrder` (`stageIndex: 0`) to `psa_submitted_orders_v1`, store it in `OrderFlowPage` local state (`submittedOrder`) to render the receipt, and immediately call `resetOrder()` so subsequent tasks (`T2`, `T3`) start clean. Displays checkmark, generated Reference ID (`PSA-2026-XXXXXX`), Estimated Delivery, Payment Method, Email, Mobile No., Amount Paid, `Track this request` (`/track?ref=...`), and `Return to Home`.
- [ ] Wire submit-time validation on `Continue` click across all steps returning `Record<string, string>` inline errors.

### Phase 2 Exit Gate & Docs Handoff
- [ ] **Build Gate:** `npx tsc --noEmit` passes with **0 errors**.
- [ ] **Usability Walkthrough Gate:**
  - [ ] **T1 (Aldous):** Birth Certificate → Myself → Home Delivery → GCash → Confirmation with generated Reference ID & correct fee.
  - [ ] **T2 (John):** Marriage Certificate → Myself → OTC (7-Eleven / Palawan) instructions clearly displayed → Confirmation.
  - [ ] **T3 (Lebron):** CENOMAR → International self-arranged courier disclosure clearly visible on Homepage, `step 2 (Receiving)`, and `step 5 (Delivery)`.
  - [ ] **T5 (Error Recovery):** Click `[Edit]` from Review (or `← Back`), edit name/address, return to Review with all other inputs intact.
- [ ] **ACM Paper Handoff (Tech → Docs):** Share running `/order` build with **Cruz** & **Cusipag** to finalize the usability test script, capture "After" wizard/validation/payment screenshots, and dry-run `T1`, `T2`, `T3`, and `T5`.

---

## Day 3 / Phase 3 — Order Tracking, FAQs, HCI Evaluation & Build Verification

**Goal:** Complete `/track` and `/faqs`, verify accessibility and production build health, execute usability testing, and hand off all "After" artifacts for the COMP 013 ACM paper.

### Slice 3A — Order Status Tracker (`/track`)
- **Depends on:** Phase 2 Gate (`psa_submitted_orders_v1` & `SEED_ORDERS`).
- [ ] Build `src/pages/TrackOrderPage.tsx`:
  - Reference ID input + auto-read `?ref=...` query parameter on mount so Confirmation's `Track this request` loads immediately.
  - Clickable sample Reference ID pills (from `SEED_ORDERS`) so usability testers can test tracking with one click.
  - Lookup order: check `localStorage` (`psa_submitted_orders_v1`) first, then `SEED_ORDERS` in `src/mockData.ts`.
  - Render order summary card + 5-stage visual milestone timeline using shared `TRACKING_STAGES` (`idx < stageIndex` = completed, `idx === stageIndex` = current, `idx > stageIndex` = upcoming).
  - Clear not-found error state with guidance and sample IDs when an unknown Reference ID is entered.

### Slice 3B — Interactive Help & FAQs (`/faqs`)
- **Depends on:** Phase 1 (`src/mockData.ts` FAQ data).
- [ ] Build `src/pages/HelpFaqsPage.tsx`:
  - Real-time client-side keyword search input.
  - Category filter pills (*All*, *Ordering*, *Payments*, *Delivery & Pickup*, *International*, *ID Verification*, *Delays*).
  - Accessible expandable accordions (`aria-expanded`, keyboard operable).
  - Helpful empty-search fallback state with `Clear filters` action and link to support hotline.

### Slice 3C — Final Polish, Accessibility Check & Production Build
- **Depends on:** Slices 3A & 3B.
- [ ] Audit WCAG 2.1 AA text contrast (≥ 4.5:1), visible `focus-visible` rings, semantic landmarks (`header`, `nav`, `main`, `footer`), and keyboard tab flow across all 4 routes.
- [ ] Verify desktop-first viewports (`1440×900` and `1280×800`) have no layout breakage or horizontal overflow.
- [ ] Confirm zero references to `original assets/` in `src/`, `tsconfig.json`, or Vite build output.
- [ ] Run `npx tsc --noEmit` and `npm run build` and confirm **0 errors / clean production bundle**.

### Phase 3 Exit Gate & Final HCI Evaluation Handoff
- [ ] **Usability Gate (`T4`):** Tracking works for both a newly placed order from `T1` (via `/track?ref=...` and manual entry) and all pre-seeded mock Reference IDs, plus not-found state.
- [ ] **Full Task Suite (`T1`–`T5`):** Complete end-to-end dry run of all 5 benchmark tasks with zero console errors.
- [ ] **Final ACM Paper Artifact Package (Tech → Docs):**
  - [ ] "After" screenshots captured at `1440×900` & `1280×800` matching `original assets/` "Before" views (Homepage, Stepper + Validation, International Disclosure, Review + Payment, Confirmation, Order Tracking, FAQs).
  - [ ] Running local/preview build URL + sample Reference IDs handed to **Cruz** & **Cusipag** for participant testing.
  - [ ] Raw evaluation artifacts logged for ACM paper: Heuristic Evaluation matrix (9 problems resolved), Task Completion Rate, Time on Task, Error Count, Assistance Needed, and SUS/SEQ scores.

---

## Execution & Anti-Drift Rules (Mandatory for All Coding Turns)

1. **Read Specs First:** Before writing or modifying code, read [prd.md](./prd.md), [architecture.md](./architecture.md), and this roadmap.
2. **One Slice Per Turn:** Implement **one phase or numbered slice** (e.g., `Slice 1A`, `Slice 2B`) per turn—never jump ahead or silently refactor unrelated files.
3. **Strict TypeScript Only:** `strict: true` at all times. Zero `any`, `@ts-ignore`, or unchecked type casts.
4. **No Scope Creep or Extra Abstractions:**
   - Do **not** add backend APIs, `mockApi.ts`, `pricing.ts`, `locations.ts`, `zod`, `react-hook-form`, `useReducer`, or extra standalone pages (`/requirements`, `/fees`, `/contact`).
   - Keep validation on `Continue` click returning `Record<string, string>`.
   - Keep wizard draft **in memory only**; persist only submitted orders under `psa_submitted_orders_v1`.
5. **Respect `original assets/` Boundary:** Never modify, move, or import anything from `original assets/`.
6. **Flag Ambiguities:** Mark unconfirmed stack choices, colors, or fees with `[TO CONFIRM WITH TEAM]` instead of guessing silently.
7. **Mandatory End-of-Turn Report:** Every coding turn must end with:
   - **Files Changed:** Concise list of created/modified files.
   - **Type & Build Check:** Result of `npx tsc --noEmit` (and `npm run build` at phase gates).
   - **Manual Verification Steps:** Exact click-by-click steps to test the slice just built.
