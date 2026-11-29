# Frontend Architecture & AI Implementation Guide
## PSAHelpline UI/UX Frontend Redesign (`psahelpline.ph`)

| Metadata | Details |
| :--- | :--- |
| **Companion Doc** | [prd.md] |
| **Core Stack** | TypeScript (strict) + Tailwind CSS |
| **Runtime Mode** | 100% Client-Side Frontend Prototype (Mock Data + Local State / `localStorage`) |
| **Reference Assets** | `original assets/` (Read-only, isolated & gitignored from production builds) |

---

## 1. Tech Stack & Tooling

### 1.1 Confirmed vs. Pending Stack Decisions

| Layer | Choice | Status | Notes |
| :--- | :--- | :--- | :--- |
| **Language** | **TypeScript** (`strict: true`, no `any`) | **Confirmed** | Enforces data contracts across multi-step forms and mock services. |
| **Styling** | **Tailwind CSS** | **Confirmed** | Utility-first styling with centralized semantic design tokens for visual consistency. |
| **UI Framework** | **React 18+ (via Vite)** | `[TO CONFIRM WITH TEAM]` | Recommended for fast SPA routing, component reuse, and lightweight local setup. |
| **Client Routing** | **React Router v6+** | `[TO CONFIRM WITH TEAM]` | Clean URL routes for `/`, `/order/*`, `/track`, `/requirements`, `/fees`, `/faqs`, `/contact`. |
| **Form / Validation** | Pure TypeScript validators (or `zod` + `react-hook-form`) | `[TO CONFIRM WITH TEAM]` | Keep validation logic decoupled in `src/utils/validators.ts` regardless of form library. |
| **Icons** | `lucide-react` | `[TO CONFIRM WITH TEAM]` | Consistent stroke weight, accessible SVG icons for stepper, alerts, and trust badges. |
| **State & Persistence** | React Context + `useReducer` + `localStorage` | **Confirmed (Client-Only)** | Zero external backend; persists drafts and submitted mock orders across page reloads. |

### 1.2 Tailwind CSS Design Token Conventions
To directly resolve Problem #9 (*Inconsistent visual design / alternating light & dark themes*), all UI components must adhere to a single light-mode token palette defined in CSS variables / Tailwind config:
- **Typography:** One primary sans-serif font family (`Inter` or `Plus Jakarta Sans` `[TO CONFIRM WITH TEAM]`) with strict heading/body scale.
- **Surface Hierarchy:** Clean light backgrounds (`bg-slate-50` page canvas, `bg-white` cards, `border-slate-200` subtle dividers). No abrupt dark-mode sections.
- **Brand & Action Colors:** High-contrast primary brand accent (e.g., PSA-inspired deep blue/teal `[TO CONFIRM WITH TEAM]` passing WCAG AA ≥ 4.5:1 on white) reserved for primary CTAs, active stepper states, and links.
- **Semantic Status Colors:**
  - *Error:* `red-600` text/asterisk, `red-50` alert fill, `red-300` border.
  - *Success / Verified:* `emerald-700` text, `emerald-50` fill.
  - *Warning / Disclosure (e.g., International courier notice):* `amber-800` text, `amber-50` fill, `amber-300` border.

---

## 2. Repository & Folder Structure

### 2.1 Strict Boundary Rules
1. **`original assets/` (READ-ONLY / ISOLATED):** Contains raw saved HTML pages, `_files` bundles, scripts, and baseline screenshots from `psahelpline.ph`.
   - **NEVER** import files, CSS, JS, or images from `original assets/` into `src/` or `public/`.
   - **MUST** be listed in `.gitignore` (except any curated audit README if the team decides to track it) and excluded from `tsconfig.json` and Vite/bundler inputs so scraped scripts never pollute builds or linters.
2. **`reference/` (PLANNING & AUDIT DOCS):** Houses `prd.md`, `architecture.md`, and non-code HCI planning/audit notes. No executable application code lives here.
3. **`src/` (PRODUCTION PROTOTYPE CODE):** Clean, modular TypeScript + Tailwind codebase built from scratch.

### 2.2 Target Directory Layout

```text
PSAHelpline/
├── original assets/              # [READ-ONLY, GITIGNORED] Raw baseline captures for UX audit
├── reference/                    # Planning & HCI documentation
│   ├── prd.md                    # Product Requirements Document
│   └── architecture.md           # This file (Architecture & AI Workflow)
├── public/                       # Static assets created/owned for the redesign (e.g. favicon, SVG logo)
├── src/
│   ├── main.tsx                  # App entry point
│   ├── App.tsx                   # Top-level router & providers
│   ├── index.css                 # Tailwind directives & semantic CSS custom properties
│   ├── types/                    # Strict TypeScript data contracts
│   │   ├── order.ts              # Order, Certificate, Requester, Delivery, Payment interfaces
│   │   ├── tracking.ts           # Order status timeline & lookup models
│   │   └── content.ts            # FAQ, Fee, Requirement, Branch models
│   ├── data/                     # Typed local mock datasets (no network calls)
│   │   ├── documents.ts          # 5 PSA certificates, base fees, eligibility rules, purposes
│   │   ├── receiving.ts          # 4 fulfillment options, timelines, pickup branches, disclosures
│   │   ├── locations.ts          # Mock PH provinces, cities/municipalities, barangays
│   │   ├── payments.ts           # Payment methods & dynamic step-by-step instructions
│   │   ├── faqs.ts               # Categorized FAQ entries
│   │   └── mockOrders.ts         # Pre-seeded reference IDs for Order Tracking demos
│   ├── context/                  # Client-side state management
│   │   └── OrderContext.tsx      # Multi-step wizard reducer, draft sync, order submission
│   ├── services/                 # Pure client-side mock services & storage helpers
│   │   ├── storage.ts            # Typed localStorage read/write for drafts & submitted orders
│   │   ├── pricing.ts            # Pure fee calculation functions
│   │   └── mockApi.ts            # Simulated async delays (ID verification, payment, tracking)
│   ├── utils/
│   │   ├── validators.ts         # Per-step & per-field validation functions
│   │   └── formatters.ts         # PHP currency (₱), date, and +63 phone formatters
│   ├── components/
│   │   ├── layout/               # Header, Footer, PageContainer, WizardShell
│   │   ├── ui/                   # Reusable primitives (Button, Input, Select, RadioCard, Alert, Modal, Accordion, Badge)
│   │   └── order/                # Stepper, FeeSummaryCard, EligibilityBanner, VerificationModal
│   └── pages/
│       ├── HomePage.tsx          # 01_landing_home
│       ├── order/                # 02–09c Multi-step wizard pages
│       │   ├── OrderFlowPage.tsx # Step controller + route/step guard
│       │   ├── StepDocument.tsx
│       │   ├── StepRequester.tsx
│       │   ├── StepReceiving.tsx
│       │   ├── StepDetails.tsx
│       │   ├── StepContact.tsx
│       │   ├── StepDelivery.tsx
│       │   ├── StepVerification.tsx
│       │   ├── StepReview.tsx
│       │   ├── StepPayment.tsx
│       │   └── OrderConfirmationPage.tsx
│       ├── TrackOrderPage.tsx    # 10_track_order-status
│       ├── RequirementsPage.tsx  # 11_requirements_eligibility
│       ├── FeesDeliveryPage.tsx  # 12_fees_delivery
│       ├── HelpFaqsPage.tsx      # 13_help_faqs
│       └── ContactSupportPage.tsx# 14_support_contact
├── .gitignore                    # Must include `original assets/`
├── package.json
├── tailwind.config.ts
└── tsconfig.json                 # Strict mode; includes only `src/`
```

---

## 3. State Management & Data Contracts

### 3.1 Multi-Step State Flow (No Backend)
- **Single Source of Truth:** `OrderContext` holds the active `OrderDraft` via `useReducer`.
- **Draft Persistence (`localStorage` key: `psa_order_draft_v1`):** Updated automatically on step transitions or explicit `Save and Exit`, enabling page refresh resilience and draft resumption.
- **Submitted Orders (`localStorage` key: `psa_submitted_orders_v1`):** On simulated payment completion, the draft is converted into a `SubmittedOrder` with a generated `referenceNumber` (e.g., `PSA-2026-XXXXXX`) and appended to `localStorage`. `TrackOrderPage` queries `submittedOrders` first, then falls back to `src/data/mockOrders.ts`.

### 3.2 Core TypeScript Data Contracts (`src/types/order.ts`)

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

export type OrderStepId =
  | 'document'
  | 'requester'
  | 'receiving'
  | 'details'
  | 'contact'
  | 'delivery'
  | 'verification'
  | 'review'
  | 'payment';

export interface PersonName {
  firstName: string;
  middleName: string;
  noMiddleName: boolean;
  lastName: string;
  suffix?: string;
}

export interface CertificateDetails {
  ownerName: PersonName;
  sexAtBirth?: 'male' | 'female';
  dateOfEvent: string; // ISO YYYY-MM-DD (DOB, Marriage Date, or Death Date)
  placeOfEvent: {
    country: string;
    province: string;
    cityMunicipality: string;
  };
  fatherName?: PersonName;
  motherMaidenName?: PersonName;
  spouseName?: PersonName; // Used for Marriage Certificate
  lateRegistration: boolean;
  purpose: string;
  copies: number; // Default: 1
}

export interface ContactInfo {
  sameAsOwner: boolean;
  fullName: string;
  mobileNumber: string; // Stored normalized as +639XXXXXXXXX
  email: string;
  dateOfBirth: string;  // Used to verify 18+ requester age
}

export interface DeliveryInfo {
  // Home delivery fields
  houseStreet?: string;
  province?: string;
  cityMunicipality?: string;
  barangay?: string;
  postalCode?: string;
  landmark?: string;
  // Branch pickup fields
  pickupBranchId?: string;
  // E-certificate fields
  digitalRecipientEmail?: string;
  // International fields
  destinationCountry?: string;
  courierAcknowledged?: boolean;
}

export interface VerificationState {
  status: 'unverified' | 'verifying' | 'verified';
  mockIdType?: 'philsys' | 'passport' | 'drivers_license' | 'umid' | 'postal_id';
  verifiedAt?: string;
}

export interface FeeBreakdown {
  unitFee: number;
  copies: number;
  subtotal: number;
  fulfillmentFee: number;
  totalAmount: number;
  currency: 'PHP';
}

export interface OrderDraft {
  currentStep: OrderStepId;
  completedSteps: OrderStepId[];
  returnToReview: boolean; // True when user clicks [Edit] from Review step
  certificateType: CertificateType | null;
  relationship: RequesterRelationship | null;
  receivingMethod: ReceivingMethod | null;
  details: CertificateDetails;
  contact: ContactInfo;
  delivery: DeliveryInfo;
  verification: VerificationState;
  agreements: {
    accuracyConfirmed: boolean;
    termsAccepted: boolean;
  };
  paymentMethod: PaymentMethod | null;
}

export interface SubmittedOrder {
  referenceNumber: string;
  submittedAt: string;
  certificateType: CertificateType;
  relationship: RequesterRelationship;
  receivingMethod: ReceivingMethod;
  ownerDisplayName: string;
  contactEmail: string;
  contactMobile: string;
  paymentMethod: PaymentMethod;
  fees: FeeBreakdown;
  estimatedDelivery: string;
  statusHistory: Array<{
    stage: 'placed' | 'payment_verified' | 'psa_processing' | 'in_transit' | 'completed';
    label: string;
    description: string;
    timestamp?: string;
    state: 'completed' | 'current' | 'upcoming';
  }>;
}
```

---

## 4. Routing, Step Navigation & Mock Services

### 4.1 Route Table

| Path | Page Component | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Redesigned landing page (8 wireframe sections) |
| `/order` | `OrderFlowPage` | Redirects to `/order/document` (or active draft step) |
| `/order/:stepId` | `OrderFlowPage` | Renders active wizard step with stepper & guards |
| `/order/confirmation/:refNo` | `OrderConfirmationPage` | Post-payment receipt & `Track this request` handoff |
| `/track` | `TrackOrderPage` | Order status lookup (supports `?ref=...` query param) |
| `/requirements` | `RequirementsPage` | Eligibility, valid IDs, and authorization guide |
| `/fees` | `FeesDeliveryPage` | Transparent pricing, timelines, delays & courier rules |
| `/faqs` | `HelpFaqsPage` | Searchable & categorized interactive FAQs |
| `/contact` | `ContactSupportPage` | Support hotline, hours, PSA authorization & mock form |

### 4.2 Step Guards & Navigation Rules
1. **Linear Progression Guard:** Direct URL navigation to a later step (e.g., `/order/payment`) when prerequisite steps are incomplete must redirect the user to the earliest incomplete step.
2. **Safe Back Navigation:** `← Back` moves to the previous step in the ordered sequence without clearing the current step's partial inputs.
3. **Edit-from-Review Return Path:** Clicking `[Edit]` on `StepReview` sets `returnToReview: true` and navigates to the target step. Completing that step returns the user directly to `StepReview` unless the edit invalidates downstream steps (e.g., changing `certificateType` or `receivingMethod` clears dependent flags and requires re-confirming affected steps).
4. **Stepper Visual Grouping:** The 9 internal `OrderStepId` values map cleanly to the 7 high-level stepper labels shown in the wireframes:
   `Document` → `Requester` → `Receiving` → `Details` → `Delivery & Verification` (`contact`, `delivery`, `verification`) → `Review` → `Payment`.

### 4.3 Mock Services (`src/services/mockApi.ts`)
All simulated asynchronous actions return typed `Promise`s with brief, realistic delays (600–1000ms) so loading states can be observed during usability testing:
- `simulateIdVerification(idType)`: Resolves `{ verified: true, verifiedAt }`.
- `simulatePayment(draft)`: Validates required fields, computes `FeeBreakdown`, generates a unique `referenceNumber`, saves to `localStorage`, clears active draft, and returns `SubmittedOrder`.
- `lookupOrderStatus(referenceNumber)`: Searches `localStorage` submitted orders first, then `src/data/mockOrders.ts`; returns `SubmittedOrder | null`.

---

## 5. Strict AI Implementation Workflow (Anti-Drift Rules)

### 5.1 Mandatory Build Order (Phased Execution Gates)
Any AI coding agent working on this repository **must** follow these phases in order and wait for verification before advancing:

- **Phase 0 — Scaffold, Types & Mock Data**
  - Confirm pending stack items marked `[TO CONFIRM WITH TEAM]`.
  - Initialize Vite + React + TypeScript + Tailwind CSS (or confirmed stack) and configure `.gitignore` to exclude `original assets/`.
  - Implement `src/types/*`, `src/data/*`, `src/services/pricing.ts`, `src/services/storage.ts`, and `src/utils/validators.ts`.
  - *Gate:* `tsc --noEmit` passes with 0 errors.
- **Phase 1 — Design System, Shell & Homepage**
  - Configure Tailwind theme tokens and global light-mode styles.
  - Build reusable UI primitives (`src/components/ui/*`), `Header`, `Footer`, `WizardShell`, and `Stepper`.
  - Build `HomePage` (`01_landing_home`) with all 8 sections from the proposal wireframes.
  - *Gate:* Homepage renders cleanly on desktop & mobile with working navigation and zero console errors.
- **Phase 2 — Core Ordering Flow (Vertical Slices)**
  - Implement `OrderContext` + `OrderFlowPage` guards.
  - Build steps in small vertical slices:
    1. `StepDocument` + `StepRequester` + `StepReceiving`
    2. `StepDetails` (with document-type branching)
    3. `StepContact` + `StepDelivery` (with receiving-method branching) + `StepVerification`
    4. `StepReview` + `StepPayment` + `OrderConfirmationPage`
  - *Gate:* Complete T1, T2, T3, and T5 usability tasks end-to-end with validation, `[Edit]` jumps, and `localStorage` persistence verified.
- **Phase 3 — Secondary Pages, Edge States & Accessibility Polish**
  - Build `TrackOrderPage`, `RequirementsPage`, `FeesDeliveryPage`, `HelpFaqsPage`, and `ContactSupportPage`.
  - Audit all loading, empty, and error states, WCAG AA contrast, keyboard navigation, and mobile responsiveness.
  - *Gate:* Complete T4 (order tracking for both seed & newly placed orders) and full build (`npm run build`) with 0 TypeScript/lint errors.

### 5.2 Non-Negotiable AI Rules
1. **Read Docs First:** Before editing any code, always read `reference/prd.md` and `reference/architecture.md`.
2. **One Vertical Slice at a Time:** Implement one logical module or step group per turn. Do not refactor unrelated files or jump ahead to later phases.
3. **Strict TypeScript Only:** Never use `any`, `@ts-ignore`, or unchecked type assertions to silence compiler errors.
4. **No Fake Backend Creep:** Never add real HTTP endpoints, external payment SDKs, backend servers, or database clients. Keep all simulations cleanly inside `src/services/` and `src/data/`.
5. **Do Not Touch `original assets/`:** Treat `original assets/` as strictly read-only reference material. Never edit, delete, move, or import from it unless explicitly instructed by the user.
6. **Flag Ambiguities Explicitly:** If a fee, field rule, or stack choice is unconfirmed, mark it with `[TO CONFIRM WITH TEAM]` or `[AMBIGUOUS]` and ask rather than guessing silently.
7. **Mandatory Post-Task Report:** After every implementation task, provide:
   - A concise list of files created/modified.
   - Confirmation that `tsc --noEmit` / build checks passed.
   - Step-by-step manual verification instructions for the affected user flow.
