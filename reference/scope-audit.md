# 3-Day Academic Prototype Scope Audit
## PSAHelpline UI/UX Frontend Redesign (`psahelpline.ph`)

| Metadata | Details |
| :--- | :--- |
| **Audited Documents** | [prd.md](./prd.md), [architecture.md](./architecture.md) |
| **Constraint** | Strict 3-day solo/student academic prototype deadline (COMP 013 HCI) |
| **Goal** | Cut over-engineered or redundant scope while preserving all 9 HCI problem fixes and benchmark usability tasks (`T1`–`T5`) |

---

## 1. Five Distinct Certificate-Type Form Schemas
- **What to cut or simplify:**
  - `reference/prd.md` — Section 3.1 (Step 4) and Section 4.2 (Certificate-Type Branching)
  - `reference/architecture.md` — Section 3.2 (`CertificateDetails`)
- **Why it's overkill:** Maintaining 5 divergent field sets, validators, and Review summary layouts multiplies form code by 5×. Usability tasks `T1`–`T3` only exercise Birth, Marriage, and CENOMAR (and `T3` only checks courier disclosure).
- **Minimal viable alternative:** Keep all 5 documents selectable in Step 1 (fixes Problem #3), but use **one shared `StepDetails` form** (Owner Name + `No middle name`, Sex, Event Date, Event Place, Purpose, Copies) with only dynamic labels (e.g., *Date of Birth* vs. *Date of Marriage/Death*) and one optional conditional block (Spouse Name for Marriage; Mother/Father Name for Birth). Drop `lateRegistration` and `suffix`.

---

## 2. Cascading PH Location Dataset + Four Full Delivery Sub-Forms
- **What to cut or simplify:**
  - `reference/prd.md` — Section 3.1 (Step 5b) and Section 4.3 (Mock Location Lookups)
  - `reference/architecture.md` — Section 2.2 (`locations.ts`) and Section 3.2 (`DeliveryInfo`)
- **Why it's overkill:** Curating a hierarchical Province → City → Barangay mock dataset (plus an "Other / Manual Entry" fallback) and 4 full delivery UIs with branch schedules burns hours on data authoring that tests zero HCI hypotheses.
- **Minimal viable alternative:** Use plain text inputs for `House/Street`, `Barangay`, `City/Municipality`, `Province`, and `Postal Code` (matching the proposal wireframes). For the other 3 receiving options, keep the upfront International courier disclosure in Step 3 (fixes Problem #5) and render lightweight 1-field variants in Step 5b (a static 3-branch `<select>`, a read-only email box for E-Certificate, or a Destination Country input + courier acknowledgment checkbox for International).

---

## 3. Three Redundant Standalone Secondary Pages (`Requirements`, `Fees & Delivery`, `Contact Support`)
- **What to cut or simplify:**
  - `reference/prd.md` — Section 3.2 (Screens `11`, `12`, `14`)
  - `reference/architecture.md` — Section 2.2 (`pages/`) and Section 4.1 (Route Table)
- **Why it's overkill:** Almost all of this information is already duplicated on the Homepage (*Before You Start*, *Choose a Document*, *Receiving Options* table, *Authorized & Secure*, *Need Help* hotline). Building 3 extra full pages plus a validated mock contact form adds ~0.75–1 day of work without serving any benchmark task (`T1`–`T5`).
- **Minimal viable alternative:** Keep **only 2 standalone secondary pages**: `/track` (required for `T4`) and `/faqs` (or fold searchable FAQs into `/#faqs` on the Homepage to cut another route). Make header links for `Services`, `Fees & Delivery`, `Requirements`, and `Contact` jump cleanly to Homepage sections (`/#documents`, `/#receiving`, `/#before-you-start`, `/#need-help`), and show document requirements in a simple modal when clicking `View Details →`.

---

## 4. Draft Auto-Sync (`localStorage`), `Save and Exit` Persistence, and Draft Resume Banner
- **What to cut or simplify:**
  - `reference/prd.md` — Section 4.1 (Wizard Header & Draft Resume)
  - `reference/architecture.md` — Section 2.2 (`storage.ts`) and Section 3.1 (`psa_order_draft_v1`)
- **Why it's overkill:** Persisting half-filled drafts causes stale-schema bugs during rapid iteration and actively hurts sequential usability testing (`T1` → `T2` → `T3`) when a prior tester's draft lingers.
- **Minimal viable alternative:** Keep the active order draft **in React memory only** (fresh state on `/order`). Use `localStorage` strictly for `psa_submitted_orders_v1` (~10 lines) so newly placed orders resolve on `/track`. Make `Save and Exit` show a simple confirm/toast and route back to `/`.

---

## 5. URL-Driven Wizard Steps (`/order/:stepId`), Linear Route Guards, and Smart `[Edit]` Invalidation
- **What to cut or simplify:**
  - `reference/architecture.md` — Section 2.2 (11 files in `pages/order/`), Section 3.2 (`completedSteps`, `returnToReview`), and Section 4.1–4.2 (Step Guards & Navigation Rules)
- **Why it's overkill:** Syncing 9 step IDs to URL params, guarding direct URL jumps, mapping 9 internal IDs to 7 stepper groups, and writing dependency-invalidation logic for `[Edit]` adds fragile state-machine complexity.
- **Minimal viable alternative:** Use a **single `/order` route** controlled by a `step` index (`0..8`) in state. Clicking `[Edit]` from Review simply jumps `step` to that index and preserves all other fields (satisfies `T5` cleanly). Skip URL step guards entirely.

---

## 6. Over-Fragmented Folder Structure, `useReducer`, `mockApi.ts`, and Custom UI Primitive Library
- **What to cut or simplify:**
  - `reference/architecture.md` — Section 1.1 (`zod` + `react-hook-form`), Section 2.2 (35+ planned files across `types/`, `data/`, `services/`, `utils/`, `components/ui/`), and Section 4.3 (`mockApi.ts`)
- **Why it's overkill:** Designing 8 generic UI primitives (`Button`, `Input`, `Select`, `RadioCard`, `Alert`, `Modal`, `Accordion`, `Badge`), a `useReducer` action union, a `pricing.ts` service, and Promise-wrapped `mockApi.ts` helpers eats Day 1 in boilerplate before a single screen works.
- **Minimal viable alternative:**
  - Collapse into **~10–14 files total**: one `src/types.ts`, one `src/mockData.ts`, one `OrderContext.tsx` using plain `useState` + `updateOrder(patch)`, and direct Tailwind classes (extract only `Layout`, `Stepper`, and `FormField`).
  - Drop `mockApi.ts` and `pricing.ts`: compute `unitPrice * copies` inline (3 lines) and use a direct `setTimeout(..., 600)` inside Payment and Verification handlers for simulated loading states.
  - Skip `zod` + `react-hook-form`; use simple per-step validation functions.

---

## 7. Multi-State Simulated Identity Verification Modal
- **What to cut or simplify:**
  - `reference/prd.md` — Section 3.1 (Step 5c)
  - `reference/architecture.md` — Section 2.2 (`VerificationModal`) and Section 3.2 (`VerificationState`)
- **Why it's overkill:** The project proposal (Section 7) explicitly places *"ID verification procedures & processing"* out of scope. Building a dedicated modal with 5 ID types and verification metadata is unnecessary scope creep.
- **Minimal viable alternative:** Keep the wireframe's `Verify your identity` step as a **single inline card** (no modal): clicking `Begin Verification` shows a 600ms *"Verifying (Demo)..."* state and flips a boolean `isVerified = true` with a green confirmation banner, unlocking `Continue`.

---

## 8. Over-Engineered Validation UX & Full Responsive QA Matrix
- **What to cut or simplify:**
  - `reference/prd.md` — Section 4.2 (on-blur touch tracking, focus-scroll, 18+ DOB math, `+63` normalization) and Section 4.4 (multi-breakpoint mobile/tablet QA)
  - `reference/architecture.md` — Section 3.2 (`dateOfBirth` age validation)
- **Why it's overkill:** Hand-rolling touched-state maps, scroll-to-first-error, leap-year age checks, and dedicated mobile layout QA (also excluded in Proposal Section 7) drains time away from visible HCI improvements.
- **Minimal viable alternative:** Validate **on `Continue` click** with basic checks (`required`, `@` email check, 10–11 digit phone check, non-empty date) rendering red `*` labels and inline error text (`Record<string, string>`). Design **desktop-first (`1280px–1440px`)** using clean centered Tailwind containers (`max-w-3xl` / `max-w-5xl`) without custom mobile-only layouts.

---

## 9. Per-Order Custom `statusHistory` Arrays in Order Tracking
- **What to cut or simplify:**
  - `reference/architecture.md` — Section 3.2 (`SubmittedOrder.statusHistory`)
- **Why it's overkill:** Constructing and duplicating 5-object `statusHistory` arrays for every seed order and every newly submitted order bloats mock data and submission code.
- **Minimal viable alternative:** Store a single `stageIndex: 0 | 1 | 2 | 3 | 4` on each order and map it against **one shared 5-step milestone constant** on `TrackOrderPage` (steps `< stageIndex` = completed, `=== stageIndex` = current, `> stageIndex` = upcoming).

---

## Resulting 3-Day Build Budget (If All Cuts Applied)
- **Routes (3–4 total):**
  - `/` — Homepage + anchor sections & document-detail modal
  - `/order` — Single-route step wizard + inline confirmation
  - `/track` — Order Status Tracker
  - `/faqs` — Optional standalone FAQ page (or inline searchable FAQ on `/`)
- **Schedule:**
  - **Day 1:** Vite + Tailwind setup, `types.ts`, `mockData.ts`, `Layout`, `HomePage`
  - **Day 2:** `OrderContext` + full wizard flow + Confirmation
  - **Day 3:** `TrackOrderPage`, validation/error polish, and `T1`–`T5` walkthrough + screenshot capture
