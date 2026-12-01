# Product Requirements Document (PRD)
## PSAHelpline UI/UX Frontend Redesign (`psahelpline.ph`)

| Metadata | Details |
| :--- | :--- |
| **Course / Project** | COMP 013 – Human-Computer Interaction (Culminating Project) |
| **Target System** | PSAHelpline.ph (Authorized online civil registry portal operated by Pilipinas Teleserv for the Philippine Statistics Authority) |
| **Project Team** | Bea, Edriane Josh M. · Cruz, Joriz Ben Kurt M. · Cusipag, Julian Lawrence M. · Plotado, Jan Haji E. |
| **Document Status** | Ready for Implementation (3-Day Prototype Scope) |
| **Reference Assets** | `original assets/` (read-only baseline captures for UX audit & "Before vs. After" evaluation) |

---

## 1. Product Vision & Project Scope

### 1.1 Product Vision
Redesign the `psahelpline.ph` web experience into a clear, trustworthy, accessible, and task-oriented frontend prototype for requesting Philippine Statistics Authority (PSA) civil registry documents online. The redesign directly resolves nine documented usability and interaction problems on the existing site—including hidden fees, unmarked required fields, missing multi-step progress/back navigation, misleading international delivery copy, inconsistent visual themes, and broken/unclear calls to action—so both first-time citizens and overseas requesters can complete orders confidently and track their applications without friction.

### 1.2 Scope Boundaries

| Category | In Scope (Frontend Prototype) | Out of Scope (Simulated / Excluded) |
| :--- | :--- | :--- |
| **Ordering Flow** | End-to-end interactive multi-step request wizard on `/order` (Document → Requester → Receiving → Details → Contact → Delivery → Identity Verification → Review → Payment → Confirmation). | Real backend API calls, database persistence, PSA CRS integration, or live civil registry lookups. |
| **Payments** | Interactive payment method selection (Credit/Debit Card, GCash, Maya, QR PH, Online Banking, Over-the-Counter: 7-Eleven / Palawan) with dynamic method-specific instructions and simulated payment confirmation. | Real payment gateway integration, card tokenization, live GCash/GLife mini-app handoff, or financial processing. |
| **Identity Verification** | Lightweight inline demo card explaining ID/camera requirements with a 1-click simulated verification state. | Real camera capture, biometric/liveness checks, OCR, or ID verification backend. |
| **Order Tracking** | Dedicated `/track` page supporting pre-seeded mock reference numbers plus newly submitted prototype orders stored in `localStorage`. | Real-time courier webhooks, SMS/email notifications, or live delivery scheduling. |
| **Information & Support** | Unified Homepage covering all upfront requirements, fees, fulfillment comparison (including international courier disclosure), PSA authorization, and support details, plus document-detail modals and searchable/categorized FAQs (`/faqs`). | Standalone support ticket backend, live chat, or automated email dispatch. |
| **Visual & Layout** | Consistent light-mode visual system, single typography scale, WCAG AA contrast, clear interactive affordances, and desktop-first layout (`1280px–1440px`) using clean centered Tailwind containers. | Dedicated mobile site redesign; importing or reusing raw scraped HTML, CSS, or scripts from `original assets/`. |

---

## 2. Target Users, Personas & HCI Goals

### 2.1 Primary User Groups
1. **Self-Requesters (Document Owners):** Filipino citizens (18+) ordering their own Birth Certificate, Marriage Certificate, or CENOMAR for school, employment, passport, or travel requirements.
2. **Authorized Immediate Family / Representatives:** Parents, spouses, adult children, or authorized representatives requesting records on behalf of a family member (including Death Certificates and CENODEATH).
3. **Overseas Filipino Workers (OFWs) & Eligible Foreign Requesters:** Users abroad who need transparent pricing, international courier clarity, and smooth online card payment flows.

### 2.2 User Personas (Baseline Alignment)

| Persona | Profile | Primary Goals | Key Frustrations on Existing Site | Redesign Alignment |
| :--- | :--- | :--- | :--- | :--- |
| **Aldous M. Dela Cruz** | 20 · University Student · GCash User | Check fees upfront; apply quickly between classes; pay via GCash; see clear form progress. | Fees buried in FAQ; no progress bar or back button; broken GCash GLife button; unmarked required fields. | Upfront "Before You Start" pricing; visible stepper + Back button; working GCash simulated flow; red `*` required indicators. |
| **John P. Manabag** | 58 · Sari-sari Store Owner · Tech-hesitant Cash Payer | Order a Marriage Certificate safely; pay cash at 7-Eleven or Palawan; understand delivery status; spot clickable buttons easily. | Birth-certificate-only headline; confusing partner notice; unclear cash payment steps; delay reasons buried in FAQ. | General headline covering all 5 documents; clear Pilipinas Teleserv authorization card; step-by-step OTC instructions; clear button affordances. |
| **Lebron J. Ramos** | 34 · Overseas Filipino Worker · Desktop & Credit Card User | Request CENOMAR & apostille abroad; know total shipping cost; pay via Visa/Mastercard; smooth ID verification. | Must book own international courier without clear upfront warning; shipping fees excluded at checkout; repetitive "Order Now" redirects. | Explicit international courier disclosure on homepage & receiving step; transparent fee breakdown; single streamlined request flow. |

### 2.3 HCI Redesign Goals (Mapped to the 9 Identified Problems)

| # | Observed Problem on Existing Site | HCI Principle Violated | Target Redesign Requirement |
| :--- | :--- | :--- | :--- |
| 1 | Unclear calls to action ("Order Now" easy to miss; top options don't look clickable) | Affordance & Signifiers | Single high-contrast primary CTA (`Start a new request`) + secondary CTA (`Track an application`), with consistent button styling across all interactive controls. |
| 2 | Conflicting trust signals (unreliable-looking testimonials) | Credibility & Trust | Remove synthetic testimonials; replace with a clear, verifiable **Authorized and Secure** section stating Pilipinas Teleserv's PSA authorization and privacy practices. |
| 3 | Headline focuses only on Birth Certificate | Match Between System & Real World | General headline: *"Request a PSA certificate online"* listing all 5 supported documents (Birth, Marriage, Death, CENOMAR, CENODEATH) immediately. |
| 4 | No progress feedback or back button in multi-step forms | Visibility of System Status & User Control | Persistent horizontal stepper (`Step X of 7` + named stages), `← Back` button on every step after Step 1, and `Exit request` action. |
| 5 | Misleading international delivery option | Honesty, Error Prevention & Clarity | Explicitly disclose upfront—both in the homepage comparison table and the Receiving step—that international requesters must arrange their own courier. |
| 6 | Required fields not clearly marked | Error Prevention | Mark every required field with a red asterisk (`*`), include a form legend (`* Required field`), and show inline, field-level validation messages on submit. |
| 7 | Important info (fees, processing times, delay causes) hidden in FAQ | Recognition Rather Than Recall | Surface starting fees, typical processing times, and common delay notices directly on the homepage (*Before You Start*, *Receiving Options*, and *How It Works*). |
| 8 | Non-working GCash GLife "Launch Mini App" button | Reliability & Functional Integrity | Remove broken dead-end links; ensure every visible button and link performs a valid action or provides a clear simulated state. |
| 9 | Inconsistent visual design (alternating light/dark sections, mixed fonts) | Aesthetic & Minimalist Design / Consistency | Enforce one cohesive light-mode green/navy/white design system (**Figtree** headings + **Instrument Sans** body), standardized spacing/elevation, and WCAG 2.1 AA color contrast across every screen. |

---

## 3. User Flows & Screen Inventory

### 3.1 Core Ordering Flow (`01` – `09c`)

| ID | Baseline Reference Tag | Redesigned Screen / Step | Stepper Stage | Entry / Exit & Core Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **01** | `01_landing_home` | **Homepage / Landing** (`/`) | — | Displays all 8 wireframe sections: Hero, *Before You Start* (`#before-you-start`), *Choose a Document* (`#documents`, 5 cards with `View Details →` modal), *Receiving Options* comparison table (`#receiving`), *How It Works* (4 steps + delay notice), *Authorized & Secure*, *FAQ* preview (`#faqs`), and *Need Help* (`#need-help`, hotline `(02) 8737-1111`). **Exit:** `Start a new request` (optionally pre-selecting a document), `Track an application`, or `/faqs`. |
| **02** | `02_order_document` | **Step 1: Document Selection** | `Document` | Select 1 of 5 certificate types (Birth, Marriage, Death, CENOMAR, CENODEATH) with short description and starting fee, plus **Purpose of request** and **Number of copies (1–5)** with live estimated totals. Note: *"You can request one document type at a time."* **Exit:** Inline validation on `Continue`. |
| **03** | `03_order_consent-requester` | **Step 2: Requester & Eligibility** | `Requester` | Select relationship (`Myself`, `My child`, `My mother`, `My father`, `My spouse`, `Someone else`). Inline eligibility banner confirms 18+ requirement, authorization rules, or blocks invalid combinations (e.g., Death Certificate for `Myself`). **Exit:** `← Back` / `Continue`. |
| **04** | `04_order_receiving` | **Step 3: Receiving / Fulfillment Option** | `Receiving` | Choose `Home delivery` (PH only, 3–8 working days after PSA release), `Branch pickup` (selected branches), `E-certificate` (digital), or `International` (explicit self-arranged courier notice + acknowledgment). Displays clear per-copy fee. **Exit:** `← Back` / `Continue`. |
| **05** | `05_order_owner-details` | **Step 4: Certificate & Owner Details** | `Details` | Shared base form with dynamic event labels by document type: Owner Full Name (First, Middle + `No middle name` checkbox, Last), Sex at birth, Event Date (DOB / Marriage / Death), Event Place (City/Province text input), plus one conditional block (Spouse Name for Marriage; Parents' Names for Birth). **Exit:** Inline validation on `Continue`. |
| **06** | `06_order_contact` | **Step 5a: Contact Information** | `Delivery & Verification` | Checkbox *"My information is the same as the certificate owner"* (auto-fills full name & DOB). Captures Requester full name, Mobile number, Email address, and Date of birth. **Exit:** `← Back` / `Continue`. |
| **07** | `07_order_delivery-address` | **Step 5b: Delivery / Fulfillment Details** | `Delivery & Verification` | **Lightweight variants by Step 3:** (a) *Home delivery*: plain text inputs for House/Street, Barangay, City/Municipality, Province, Postal Code; (b) *Branch pickup*: static 3-branch `<select>`; (c) *E-certificate*: read-only confirmation of recipient email; (d) *International*: Destination Country text input + courier acknowledgment checkbox. **Exit:** `← Back` / `Continue`. |
| **08** | `08_order_verification` | **Step 5c: Identity Verification (Demo)** | `Delivery & Verification` | Inline card explaining privacy protection & requirements (1 accepted government-issued ID + camera). Clicking `Begin Verification` shows a ~600ms *"Verifying (Demo)..."* state and flips to a green `✓ Identity Verified (Demo)` banner, unlocking `Continue`. **Exit:** `← Back` / `Continue`. |
| **09** | `09_order_review-payment` | **Step 6: Review Your Request** | `Review` | Grouped summary cards (*Document & Receiving*, *Certificate Details*, *Contact & Delivery*, *Fee Breakdown*) with `[Edit]` jump-links that jump directly to the target step while preserving all other fields. Requires checking both *Accuracy Confirmation* and *User Agreement & Privacy Policy*. **Exit:** `← Back` / `Proceed to Payment`. |
| **09b** | `09_order_review-payment` | **Step 7: Payment (Simulated)** | `Payment` | Displays Amount Due (`unitFee × copies`). Radio list: Credit/Debit Card, GCash, Maya, QR PH, Online Banking, Over-the-Counter (7-Eleven / Palawan). Dynamic instructions panel updates immediately per selection. Clicking `Pay ₱XXX.00` triggers a ~600ms processing state → Confirmation. |
| **09c** | `09_order_confirmation` | **Confirmation: Request Received** | Complete | Displays success icon, Estimated Delivery window, Payment Method, Email, Mobile No., Amount Paid, and generated Reference ID (`PSA-2026-XXXXXX`). Saves mock order to `localStorage` so `Track this request` loads its live status immediately. **Exit:** `Track this request` (`/track?ref=...`) or `Return to Home`. |

> **Confirmed Unit Pricing (`src/mockData.ts`):** Birth / Marriage / Death — `₱365.00` (Home Delivery, E-Certificate, or International base + self-arranged courier) and `₱300.00` (Branch Pickup). CENOMAR / CENODEATH — `₱420.00` (Home Delivery, E-Certificate, or International base + self-arranged courier) and `₱355.00` (Branch Pickup).

### 3.2 Secondary Screens & Anchored Sections

| Route / Anchor | Screen / Section | Core Features & Mock Behaviors |
| :--- | :--- | :--- |
| `/track` | **Track Application / Order Status** | Input Reference ID (supports `?ref=...` query param and clickable sample IDs for testers). Resolves newly submitted orders from `localStorage` plus pre-seeded mock orders. Renders a 5-stage visual progress timeline (`Order Placed` → `Payment Verified` → `PSA Processing` → `Out for Delivery / Ready for Pickup` → `Completed`) and clear not-found error state. |
| `/faqs` | **Help Center & Interactive FAQs** | Real-time keyword search, category filter pills (*Ordering*, *Payments*, *Delivery & Pickup*, *International*, *ID Verification*, *Delays*), expandable accordions, and empty-search fallback state. |
| `/#documents` + Modal | **Services & Document Requirements** | Homepage 5-document grid; clicking `View Details →` opens a clean modal detailing eligibility, accepted valid IDs, fees, and typical processing time for that document. |
| `/#receiving` & `/#before-you-start` | **Fees, Delivery & Delays** | Homepage upfront metrics + 4-option fulfillment comparison table (including explicit international self-arranged courier note) + delay explanation note. |
| `/#need-help` | **Contact Support & Authorization** | Support hotline `(02) 8737-1111` (Mon–Sat, 8:00 AM–5:00 PM), Pilipinas Teleserv PSA authorization card, and quick links to `/track` and `/faqs`. |

---

## 4. Functional & UX Requirements

### 4.1 Navigation, Stepper & Session Control
- **Global Header:** White sticky bar featuring the circular PSA seal (`psa-logo.png`) + `PSAHelpline.ph` wordmark (`psahelpline-logo.svg`), primary navigation links (`Services`, `Delivery`, `Requirements`, `FAQ`, `Track Application`), accessible compact menu (`< lg`), and a high-contrast `Start a Request` CTA (scoped `#0E2FD2` blue on homepage; `#177E23` green on utility pages).
- **Wizard Header & Stepper:** Focused white header with PSA seal + `PSAHelpline.ph` wordmark, a truthful `Exit request` button (warns that entered details are not saved and will be cleared, calls `resetOrder()`, and returns to `/`), and a green horizontal stepper showing completed, active, and upcoming stages (`Document`, `Requester`, `Receiving`, `Details`, `Delivery & Verification`, `Review`, `Payment`) plus `Step X of 7` indicator.
- **Back & `[Edit]` Navigation:** Every step after Step 1 includes `← Back` preserving entered data. Clicking `[Edit]` on Review jumps directly to the target step without clearing other entered values.
- **Session Reset:** Active wizard state lives in memory and calls `resetOrder()` on `/order` mount (before applying optional `?doc=` pre-selection), on `Exit request`, and immediately after saving an order on Confirmation so every usability test task starts cleanly.

### 4.2 Forms, Validation & Fee Calculation
- **Required Field Signifiers:** Every required label displays a red asterisk (`*`) with `aria-required="true"` and a form legend (`* Required field`).
- **Validation Behavior:** Validate on `Continue` click using straightforward per-step checks:
  - Required non-empty text/selections (with `No middle name` checkbox exempting Middle Name).
  - Basic email format check (`@` and domain).
  - Mobile phone check (10–11 digits).
  - Non-empty date selections and required Review checkboxes.
  - Display clear inline error messages (`role="alert"`) and red borders directly on invalid fields.
- **Dynamic Fee Calculation:** Compute `total = unitPrice × copies` directly from the selected document and receiving method and display the itemized breakdown on Review and Payment.

### 4.3 UI States & Accessibility
- **Required UI States:**
  - **Default:** Clear visual hierarchy, helpful field hints/placeholders.
  - **Validation Error:** Red border + plain-language inline error text.
  - **Loading / Processing:** Brief ~600ms simulated feedback on Identity Verification and Payment submission.
  - **Empty / Not Found:** Helpful fallback message for 0 FAQ search matches or unknown Tracking Reference IDs (with clickable sample IDs).
  - **Success:** Confirmation receipt and verified badges.
- **Accessibility & Layout:** WCAG 2.1 AA text contrast (≥ 4.5:1), visible `focus-visible` keyboard rings, semantic HTML landmarks (`header`, `nav`, `main`, `footer`), and clean desktop-first layout (`1280px–1440px`) centered with standard Tailwind containers (`max-w-3xl` / `max-w-5xl`).

---

## 5. HCI Evaluation Alignment

### 5.1 Heuristic Evaluation Support (Nielsen's 10 Heuristics)
- **Visibility of System Status:** Stepper, inline eligibility feedback, simulated verification/payment states, and tracking timeline.
- **Match Between System & Real World:** Plain-language labels, realistic PH payment options (GCash, Maya, 7-Eleven, Palawan), transparent courier terminology.
- **User Control & Freedom:** Universal `← Back`, `Exit request`, and `[Edit]` jump-links on Review.
- **Consistency & Standards:** Unified light-mode green/navy/white theme (**Figtree** headings + **Instrument Sans** body), uniform button and input styling.
- **Error Prevention & Recovery:** Eligibility guardrails, `*` required markers, `No middle name` toggle, inline error guidance.

### 5.2 Task-Based Usability Testing Scenarios
Supports measuring **Task Completion Rate**, **Time on Task**, **Error Count**, **Assistance Needed**, and **Post-Task Satisfaction (SUS / SEQ)**:

| Task ID | Persona Link | Scenario | Success Condition |
| :--- | :--- | :--- | :--- |
| **T1** | Aldous (Student) | Find the cost of a Birth Certificate and complete a self-request for Home Delivery paid via GCash. | Reaches Confirmation screen with generated Reference ID and correct fee. |
| **T2** | John (Cash Payer) | Request a Marriage Certificate for himself and choose Over-the-Counter (7-Eleven / Palawan) payment, then locate payment instructions. | Selects Marriage Certificate, views OTC instructions on Payment step, and completes mock order. |
| **T3** | Lebron (OFW) | Check international delivery requirements for a CENOMAR and identify whether courier booking is included. | Locates explicit self-arranged courier disclosure on Homepage, `step 2 (Receiving)`, or `step 5 (Delivery)` without digging through FAQ. |
| **T4** | All Personas | Track an existing order (or the order just placed in T1) and check its current fulfillment stage. | Enters Reference ID on `/track` and reads the active timeline stage. |
| **T5** | All Personas | Recover from a form mistake: go back from Review to edit a misspelled name or delivery address without losing other form inputs. | Uses `[Edit]` or `← Back`, updates field, and returns to Review with all other data intact. |

### 5.3 "Before vs. After" Artifact Capture
- **"Before" Artifacts:** Sourced exclusively from `original assets/` (read-only baseline captures).
- **"After" Artifacts:** Captured from the live prototype at desktop viewports (`1440×900` / `1280×800`) covering Homepage, Stepper & Form Validation, International Disclosure, Review/Payment, and Order Tracking.

---

## 6. 3-Day Delivery Milestones & Acceptance Criteria

| Day / Phase | Milestone | Acceptance Criteria ("Definition of Done") |
| :--- | :--- | :--- |
| **Day 1 (Phase 1)** | **Scaffold, Types, Mock Data & Homepage** | Vite + React + TypeScript + Tailwind configured; `.gitignore` excludes `original assets/`; `src/types.ts`, `src/mockData.ts`, `Layout`, `DocumentModal`, and full 8-section `HomePage` built with zero TypeScript/console errors and working anchor links. |
| **Day 2 (Phase 2)** | **Core Ordering Wizard & Confirmation** | `OrderContext` and single-route `/order` wizard work end-to-end (`Document` → `Payment` → `Confirmation`); shared `StepDetails` + conditional fields, lightweight receiving variants, inline demo ID verification, submit-time validation, `[Edit]` jumps, dynamic totals, and `localStorage` order saving verified. |
| **Day 3 (Phase 3)** | **Order Tracking, FAQs & Usability Polish** | `/track` resolves both seed IDs and newly submitted orders against the 5-stage milestone timeline; `/faqs` search & category filters work with empty state; all 5 benchmark tasks (`T1`–`T5`) pass cleanly; `npm run build` passes with 0 errors; "After" screenshots captured. |
