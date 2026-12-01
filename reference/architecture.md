# Frontend Architecture & AI Implementation Guide
## PSAHelpline UI/UX Frontend Redesign (`psahelpline.ph`)

| Metadata | Details |
| :--- | :--- |
| **Companion Doc** | [prd.md](./prd.md) |
| **Core Stack** | React 18+ (Vite) · TypeScript (`strict: true`) · Tailwind CSS |
| **Runtime Mode** | 100% Client-Side Frontend Prototype (In-Memory Wizard + `localStorage` Submitted Orders) |
| **Reference Assets** | `original assets/` (Read-only, isolated & gitignored from production builds) |

---

## 1. Tech Stack & Tooling

### 1.1 Stack Decisions

| Layer | Choice | Status | Notes |
| :--- | :--- | :--- | :--- |
| **Language** | **TypeScript** (`strict: true`, no `any`) | **Confirmed** | Enforces clean data contracts in `src/types.ts`. |
| **Styling** | **Tailwind CSS** | **Confirmed** | Direct utility classes with a unified light-mode palette. |
| **UI Framework** | **React 18+ (via Vite)** | **Confirmed** | Fast local dev server and clean component composition. |
| **Client Routing** | **React Router v6+** (`react-router-dom`) | **Confirmed** | Minimal 4-route setup: `/`, `/order`, `/track`, `/faqs`. |
| **Icons** | `lucide-react` | **Confirmed** | Lightweight, consistent icons for stepper, alerts, and trust cards. |
| **State & Validation** | React Context (`useState`) + plain TypeScript validators | **Confirmed** | Zero external form/state libraries; fast to author and debug. |

### 1.2 Tailwind CSS Design Token Conventions (Aligned with `design.md`)
To directly resolve Problem #9 (*Inconsistent visual design / alternating light & dark themes*), enforce one unified light-mode green/navy/white system across all screens:
- **Typography:** **Figtree (700)** for headings and **Instrument Sans (400/500/600)** for body, labels, and controls.
- **Surface Hierarchy:** `#FFFFFF` (`surface-page` / `surface-card`) primary canvas, `#F6FFEA` (`surface-tint`) pale-green contextual grouping, `#F8FAFC` (`surface-subtle`) quiet inset areas, `#DDE3E8` (`border-subtle`), `#C4EA97` (`border-brand`), and `#878787` (`border-control`).
- **Brand & Action Colors:** Primary green actions (`action-primary: #177E23`, hover `#146D1E`, pressed `#105C19`; `brand-green: #1A8C27` for large readiness figures). Scoped `brand-blue: #0E2FD2` is reserved strictly for the homepage header `Start a Request` CTA and opaque `3px` `focus-visible` outlines.
- **Semantic Status Colors:**
  - *Error:* `#B91C1C` (`status-error-text`) on `#FEF2F2` (`status-error-bg`).
  - *Success / Verified:* `#166534` (`status-success-text`) on `#F0FDF4` (`status-success-bg`).
  - *Warning / Disclosure (International courier notice):* `#854D0E` (`status-warning-text`) on `#FEFCE8` (`status-warning-bg`).
  - *Information:* `#111C2D` (`status-info-text`) on `#F6FFEA` (`status-info-bg`).

---

## 2. Repository & Folder Structure

### 2.1 Strict Boundary Rules
1. **`original assets/` (READ-ONLY / ISOLATED):** Raw saved HTML pages, `_files` bundles, scripts, and baseline screenshots from `psahelpline.ph`.
   - **NEVER** import files, CSS, JS, or images from `original assets/` into `src/` or `public/`.
   - **MUST** be listed in `.gitignore` and excluded from `tsconfig.json` and Vite builds.
2. **`reference/` (PLANNING & AUDIT DOCS):** Houses `prd.md`, `architecture.md`, and `scope-audit.md`. No executable application code lives here.
3. **`src/` (LEAN PROTOTYPE CODE):** Flat, scannable ~12–14 file structure optimized for a 3-day build.

### 2.2 Target Directory Layout

```text
PSAHelpline/
├── original assets/              # [READ-ONLY, GITIGNORED] Raw baseline captures for UX audit
├── reference/                    # Planning & HCI documentation
│   ├── prd.md                    # Product Requirements Document
│   ├── architecture.md           # This file (Architecture & AI Workflow)
│   └── scope-audit.md            # Signed-off 3-day scope audit
├── public/                       # Static assets owned for the redesign (favicon, SVG logo)
├── src/
│   ├── main.tsx                  # App entry point
│   ├── App.tsx                   # Top-level Router (/, /order, /track, /faqs) + OrderProvider
│   ├── index.css                 # Tailwind directives & base light-mode styles
│   ├── types.ts                  # All TypeScript interfaces & unions in one file
│   ├── mockData.ts               # Certificates, receiving options, branches, payments, FAQs, seed orders, tracking stages
│   ├── context/
│   │   └── OrderContext.tsx      # In-memory OrderDraft (useState) + localStorage submitted orders (~10-line helper)
│   ├── components/
│   │   ├── Layout.tsx            # Shared Header, Footer & centered desktop-first container
│   │   ├── Stepper.tsx           # 7-stage horizontal progress bar & Step X of 7 indicator
│   │   ├── FormField.tsx         # Reusable label + red `*` indicator + inline error text
│   │   └── DocumentModal.tsx     # Requirements & fees detail modal for Homepage document cards
│   └── pages/
│       ├── HomePage.tsx          # 8 wireframe sections + anchor targets (#documents, #receiving, #before-you-start, #need-help)
│       ├── OrderFlowPage.tsx     # Single-route /order wizard (step index 0..8 + inline confirmation)
│       ├── TrackOrderPage.tsx    # /track lookup + 5-stage milestone timeline
│       └── HelpFaqsPage.tsx      # /faqs searchable & category-filtered accordion
├── .gitignore                    # Must include `original assets/`
├── package.json
├── tailwind.config.ts
└── tsconfig.json                 # Strict mode; includes only `src/`
```

> **Note on `OrderFlowPage.tsx`:** If `OrderFlowPage.tsx` grows past ~350 lines, split only the step views into lightweight sub-components in `src/pages/order/` (e.g., `StepDetails.tsx`, `StepReviewPayment.tsx`) without adding extra routes or abstractions.

---

## 3. State Management & Data Contracts

### 3.1 Client-Side State & Persistence
- **Active Wizard Draft (In-Memory Only):** Held inside `OrderContext` via `useState<OrderDraft>` with a simple `updateOrder(patch)` helper and `resetOrder()`. Call `resetOrder()` on `/order` mount (before applying any `?doc=` pre-selection), on `Exit request`, and immediately after saving a `SubmittedOrder` (holding `submittedOrder` in `OrderFlowPage` local state to render `step 9`) so sequential usability tasks (`T1` → `T2` → `T3`) always start clean.
- **Submitted Orders (`localStorage` key: `psa_submitted_orders_v1`):** On simulated payment completion, the order is appended to `localStorage` via a ~10-line helper inside `OrderContext.tsx`. `TrackOrderPage` checks `localStorage` submitted orders first, then falls back to `SEED_ORDERS` in `src/mockData.ts`.
- **Inline Simulations:** Compute `totalAmount = unitPrice * copies` inline (3 lines) and use a direct `setTimeout(..., 600)` inside the Identity Verification and Payment submit handlers for loading feedback.

### 3.2 Core TypeScript Data Contracts (`src/types.ts`)

```ts
export type CertificateType =
  | 'birth'
  | 'marriage'
  | 'death'
  | 'cenomar'
  | 'cenodeath';

export type RequesterRelationship =
  | 'self'
  | 'child'
  | 'mother'
  | 'father'
  | 'spouse'
  | 'other';

export type ReceivingMethod =
  | 'home_delivery'
  | 'branch_pickup'
  | 'e_certificate'
  | 'international';

export type PaymentMethod =
  | 'card'
  | 'gcash'
  | 'maya'
  | 'qr_ph'
  | 'online_banking'
  | 'otc_cash';

export interface PersonName {
  firstName: string;
  middleName: string;
  noMiddleName: boolean;
  lastName: string;
}

export interface CertificateDetails {
  ownerName: PersonName;
  sexAtBirth: 'male' | 'female' | '';
  dateOfEvent: string;     // Labeled dynamically: DOB / Marriage Date / Death Date
  placeOfEvent: string;    // City/Municipality, Province
  fatherName?: string;     // Shown for Birth Certificate
  motherMaidenName?: string; // Shown for Birth Certificate
  spouseName?: string;     // Shown for Marriage Certificate
  purpose: string;         // Collected on Step 0 (Document Selection)
  copies: number;          // 1–5, default 1; collected on Step 0 (Document Selection)
}

export interface ContactInfo {
  sameAsOwner: boolean;
  fullName: string;
  mobileNumber: string;
  email: string;
  dateOfBirth: string;
}

export interface DeliveryInfo {
  // Home delivery (plain text inputs)
  houseStreet: string;
  barangay: string;
  cityMunicipality: string;
  province: string;
  postalCode: string;
  // Branch pickup (static 3-branch select)
  pickupBranch: string;
  // International (country + disclosure acknowledgment)
  destinationCountry: string;
  courierAcknowledged: boolean;
}

export interface OrderDraft {
  certificateType: CertificateType | null;
  relationship: RequesterRelationship | null;
  receivingMethod: ReceivingMethod | null;
  details: CertificateDetails;
  contact: ContactInfo;
  delivery: DeliveryInfo;
  isVerified: boolean;
  agreements: {
    accuracyConfirmed: boolean;
    termsAccepted: boolean;
  };
  paymentMethod: PaymentMethod | null;
}

export type TrackingStageIndex = 0 | 1 | 2 | 3 | 4;

export interface SubmittedOrder {
  referenceNumber: string; // e.g., PSA-2026-482910
  submittedAt: string;
  certificateType: CertificateType;
  relationship: RequesterRelationship;
  receivingMethod: ReceivingMethod;
  ownerDisplayName: string;
  contactEmail: string;
  contactMobile: string;
  paymentMethod: PaymentMethod;
  copies: number;
  unitPrice: number;
  totalAmount: number;
  estimatedDelivery: string;
  stageIndex: TrackingStageIndex; // Maps to shared TRACKING_STAGES constant
}
```

---

## 4. Routing, Wizard Flow & Validation

### 4.1 Route Table (4 Routes Total)

| Path | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Redesigned landing page (8 wireframe sections + `#documents`, `#receiving`, `#before-you-start`, `#need-help` anchors with `location.hash` scroll support + `DocumentModal`) |
| `/order` | `OrderFlowPage` | Single-route step wizard (`step: 0..8`, supports `?doc=<certificateType>`) + inline Confirmation screen (`step === 9`) |
| `/track` | `TrackOrderPage` | Order status lookup (supports `?ref=PSA-...` query param + clickable sample IDs) |
| `/faqs` | `HelpFaqsPage` | Searchable & category-filtered FAQ accordion |

### 4.2 Single-Route Step Navigation (`/order`)
- `OrderFlowPage` tracks `step` as a plain number (`0` through `9`):
  - `0`: Document (certificate, purpose & copies) · `1`: Requester · `2`: Receiving · `3`: Details · `4`: Contact · `5`: Delivery · `6`: Identity Verification (Demo) · `7`: Review · `8`: Payment · `9`: Confirmation.
- **Stepper Mapping:** Steps `4`, `5`, and `6` highlight the `Delivery & Verification` stage in the 7-stage `Stepper` component.
- **Back & `[Edit]`:** `← Back` decrements `step` without losing inputs. Clicking `[Edit]` on `Review` (`step === 7`) sets `step` to `0 (Document)`, `2 (Receiving)`, `3 (Details)`, `4 (Contact)`, or `5 (Delivery)` while keeping all other fields intact; users can step forward or click `Return to Review` directly.
- **`Exit request`:** Prompts a clear confirmation warning that entered details are not saved and will be cleared, calls `resetOrder()`, and navigates back to `/`.

### 4.3 Per-Step Validation Rules
- Validate **on `Continue` click** using a plain function returning `Record<string, string>` (field key → error message).
- Keep checks pragmatic and readable:
  - Required non-empty checks (`!val.trim()`) for all `*` fields (skip `middleName` when `noMiddleName === true`).
  - Email contains `@` and `.`.
  - Mobile contains 10–11 numeric digits.
  - Review requires both confirmation checkboxes checked; Payment requires a selected `paymentMethod`.
  - Identity Verification requires `isVerified === true`.

### 4.4 Order Tracking Rendering (`TrackOrderPage`)
Define one shared 5-step constant `TRACKING_STAGES` in `src/mockData.ts`:
1. `0` — Order Placed
2. `1` — Payment Verified
3. `2` — PSA Processing
4. `3` — Out for Delivery / Ready for Pickup
5. `4` — Completed

For any matched `SubmittedOrder`, render each stage using simple index comparison (`idx < order.stageIndex` = completed, `idx === order.stageIndex` = current, `idx > order.stageIndex` = upcoming).

---

## 5. Strict AI Implementation Workflow (Anti-Drift Rules)

### 5.1 3-Day Phased Build Order (Execution Gates)
Follow these phases in strict order and verify each gate before advancing:

- **Day 1 (Phase 1) — Scaffold, Data Contracts & Homepage**
  - Scaffold Vite + React + TypeScript + Tailwind CSS (`react-router-dom`, `lucide-react`, `Figtree`/`Instrument Sans`, green `action-primary` + scoped homepage `brand-blue` CTA tokens) and add `original assets/` to `.gitignore`.
  - Implement `src/types.ts`, `src/mockData.ts`, `src/components/Layout.tsx`, `src/components/DocumentModal.tsx`, and `src/pages/HomePage.tsx`.
  - *Gate:* `npx tsc --noEmit` passes with 0 errors; Homepage renders all 8 wireframe sections with working anchors and document detail modal.
- **Day 2 (Phase 2) — Core Ordering Wizard & Confirmation**
  - Implement `src/context/OrderContext.tsx`, `src/components/Stepper.tsx`, `src/components/FormField.tsx`, and `src/pages/OrderFlowPage.tsx` (steps `0`–`9`).
  - *Gate:* End-to-end walkthrough of `T1`, `T2`, `T3`, and `T5` passes with inline validation, `[Edit]` jumps preserving data, simulated verification/payment spinners, and `localStorage` order persistence.
- **Day 3 (Phase 3) — Tracking, FAQs & Final Polish**
  - Implement `src/pages/TrackOrderPage.tsx` and `src/pages/HelpFaqsPage.tsx`.
  - Verify `T4` (tracking both seed IDs and newly submitted orders via `/track?ref=...`), empty/not-found states, WCAG AA contrast, and keyboard navigation.
  - *Gate:* `npm run build` succeeds with 0 TypeScript/lint errors; ready for usability testing and "After" screenshot capture.

### 5.2 Non-Negotiable AI Rules
1. **Read Docs First:** Before writing code, read `reference/prd.md`, `reference/architecture.md`, and `reference/roadmap.md`.
2. **One Phase / Vertical Slice at a Time:** Build one phase or cohesive slice per turn; do not introduce extra abstractions, libraries, or pages outside this spec.
3. **Strict TypeScript Only:** Never use `any`, `@ts-ignore`, or unchecked casts.
4. **Client-Side Only:** Never add backend servers, real HTTP requests, or external payment/ID SDKs.
5. **Do Not Touch `original assets/`:** Keep `original assets/` strictly read-only and never import from it.
6. **Flag Ambiguities:** Mark unconfirmed fees or rules with `[TO CONFIRM WITH TEAM]` instead of guessing silently.
7. **Post-Task Summary:** After every coding step, report files created/modified, `tsc --noEmit` / build status, and concise manual verification steps.
