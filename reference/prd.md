# Product Requirements Document (PRD)
## PSAHelpline UI/UX Frontend Redesign (`psahelpline.ph`)

| Metadata | Details |
| :--- | :--- |
| **Course / Project** | COMP 013 – Human-Computer Interaction (Culminating Project) |
| **Target System** | PSAHelpline.ph (Authorized online civil registry portal operated by Pilipinas Teleserv for the Philippine Statistics Authority) |
| **Project Team** | Bea, Edriane Josh M. · Cruz, Joriz Ben Kurt M. · Cusipag, Julian Lawrence M. · Plotado, Jan Haji E. |
| **Document Status** | Draft v1.0 — Planning & Baseline Alignment |
| **Reference Assets** | `original assets/` (read-only baseline captures for UX audit & "Before vs. After" evaluation) |

---

## 1. Product Vision & Project Scope

### 1.1 Product Vision
Redesign the `psahelpline.ph` web experience into a clear, trustworthy, accessible, and task-oriented frontend prototype for requesting Philippine Statistics Authority (PSA) civil registry documents online. The redesign directly resolves nine documented usability and interaction problems on the existing site—including hidden fees, unmarked required fields, missing multi-step progress/back navigation, misleading international delivery copy, inconsistent visual themes, and broken/unclear calls to action—so both first-time citizens and overseas requesters can complete orders confidently and track their applications without friction.

### 1.2 Scope Boundaries

| Category | In Scope (Frontend Prototype) | Out of Scope (Simulated / Excluded) |
| :--- | :--- | :--- |
| **Ordering Flow** | End-to-end interactive multi-step request wizard (Document → Requester → Receiving → Certificate Details → Contact, Delivery & Verification → Review → Payment → Confirmation). | Real backend API calls, database persistence, PSA CRS integration, or real civil registry record lookups. |
| **Payments** | Interactive payment method selection (Credit/Debit Card, GCash, Maya, QR PH, Online Banking, Over-the-Counter: 7-Eleven / Palawan) with dynamic method-specific instructions and simulated payment confirmation. | Real payment gateway integration, card tokenization, live GCash/GLife mini-app handoff, or financial transaction processing. |
| **Identity Verification** | Simulated client-side ID verification step explaining requirements (1 government-issued ID + camera) and mock verification state progression. | Real camera capture, biometric/liveness checks, OCR, or government ID verification backend. |
| **Order Tracking** | Interactive order status lookup supporting pre-seeded mock reference numbers plus newly created prototype orders saved in `localStorage`. | Real-time courier webhooks, SMS/email notifications, or live delivery scheduling. |
| **Information & Support** | Unified homepage, upfront fees/processing times, transparent fulfillment comparison (including international courier disclosure), requirements guide, interactive searchable/categorized FAQs, and contact/support page. | Live chat backend, real support ticket submission, or automated email dispatch. |
| **Visual & Responsiveness** | Consistent light-mode visual system, single typography scale, WCAG AA contrast, clear interactive affordances, and responsive desktop/tablet/mobile layouts (`[TO CONFIRM WITH TEAM]: Proposal Section 7 lists dedicated mobile site redesign as out of scope; prototype will be desktop-first with responsive Tailwind breakpoints`). | Importing or reusing raw scraped HTML, CSS, or scripts from `original assets/`. |

---

## 2. Target Users, Personas & HCI Goals

### 2.1 Primary User Groups
1. **Self-Requesters (Document Owners):** Filipino citizens (18+) ordering their own Birth Certificate, Marriage Certificate, or CENOMAR for school, employment, passport, or travel requirements.
2. **Authorized Immediate Family / Representatives:** Parents, spouses, adult children, or authorized representatives requesting records on behalf of a family member (including Death Certificates and CENODEATH).
3. **Overseas Filipino Workers (OFWs) & Eligible Foreign Requesters:** Users abroad who need transparent pricing, apostille/international courier clarity, and smooth online card payment flows.

### 2.2 User Personas (Baseline Alignment)

| Persona | Profile | Primary Goals | Key Frustrations on Existing Site | Redesign Alignment |
| :--- | :--- | :--- | :--- | :--- |
| **Aldous M. Dela Cruz** | 20 · University Student · GCash User | Check fees upfront; apply quickly between classes; pay via GCash; see clear form progress. | Fees buried in FAQ; no progress bar or back button; broken GCash GLife button; unmarked required fields. | Upfront "Before You Start" pricing; visible stepper + Back button; working GCash simulated flow; red `*` required indicators. |
| **John P. Manabag** | 58 · Sari-sari Store Owner · Tech-hesitant Cash Payer | Order a Marriage Certificate safely; pay cash at 7-Eleven or Palawan; understand delivery status; spot clickable buttons easily. | Birth-certificate-only headline; confusing partner notice; unclear cash payment steps; delay reasons buried in FAQ. | General headline covering all 5 documents; clear Pilipinas Teleserv authorization card; step-by-step OTC instructions; accessible button affordances. |
| **Lebron J. Ramos** | 34 · Overseas Filipino Worker · Desktop & Credit Card User | Request CENOMAR & apostille abroad; know total shipping cost; pay via Visa/Mastercard; smooth ID verification. | Must book own international courier without clear upfront warning; shipping fees excluded at checkout; repetitive "Order Now" redirects. | Explicit international courier disclosure on homepage & receiving step; transparent fee breakdown; single streamlined request flow. |

### 2.3 HCI Redesign Goals (Mapped to the 9 Identified Problems)

| # | Observed Problem on Existing Site | HCI Principle Violated | Target Redesign Requirement |
| :--- | :--- | :--- | :--- |
| 1 | Unclear calls to action ("Order Now" easy to miss; top options don't look clickable) | Affordance & Signifiers | Single high-contrast primary CTA (`Start a new request`) + secondary CTA (`Track an application`), with consistent button styling across all interactive controls. |
| 2 | Conflicting trust signals (unreliable-looking testimonials) | Credibility & Trust | Remove synthetic testimonials; replace with a clear, verifiable **Authorized and Secure** section stating Pilipinas Teleserv's PSA authorization and privacy practices. |
| 3 | Headline focuses only on Birth Certificate | Match Between System & Real World | General headline: *"Request a PSA certificate online"* listing all 5 supported documents (Birth, Marriage, Death, CENOMAR, CENODEATH) immediately. |
| 4 | No progress feedback or back button in multi-step forms | Visibility of System Status & User Control | Persistent horizontal stepper (`Step X of N` + named stages), `← Back` button on every step after Step 1, and `Save and Exit` action. |
| 5 | Misleading international delivery option | Honesty, Error Prevention & Clarity | Explicitly disclose upfront—both in the homepage comparison table and the Receiving step—that international requesters must arrange their own courier. |
| 6 | Required fields not clearly marked | Error Prevention | Mark every required field with a red asterisk (`*`), include a form legend (`* Required field`), and provide inline, field-level validation messages. |
| 7 | Important info (fees, processing times, delay causes) hidden in FAQ | Recognition Rather Than Recall | Surface starting fees, typical processing times, and common delay notices directly on the homepage ("Before You Start" & "How It Works") and Fees page. |
| 8 | Non-working GCash GLife "Launch Mini App" button | Reliability & Functional Integrity | Remove broken dead-end links; ensure every visible button and link performs a valid action or provides a clear simulated state. |
| 9 | Inconsistent visual design (alternating light/dark sections, mixed fonts) | Aesthetic & Minimalist Design / Consistency | Enforce one cohesive light-mode design system, one font family, standardized spacing/elevation, and WCAG 2.1 AA color contrast across every screen. |

---

## 3. User Flows & Screen Inventory

### 3.1 Core Ordering Flow (`01` – `09` + Confirmation)

The table below maps the baseline reference captures in `original assets/` to the redesigned prototype steps and screens.

| ID | Baseline Reference Tag | Redesigned Screen / Step | Stepper Stage | Entry / Exit & Core Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **01** | `01_landing_home` | **Homepage / Landing** | — | **Entry:** Root route (`/`). Displays Hero, *Before You Start*, *Choose a Document* (5 cards), *Receiving Options* table, *How It Works* (4 steps), *Authorized & Secure*, *FAQ* accordion, and *Need Help* cards. **Exit:** `Start a new request` (optional pre-selected doc), `Track an application`, or secondary pages. |
| **02** | `02_order_document` | **Step 1: Document Selection** | `Document` | Select 1 of 5 certificate types (Birth, Marriage, Death, CENOMAR, CENODEATH) with short description and starting fee. Note: *"You can request one document type at a time."* **Exit:** `Continue` enabled only after selection. |
| **03** | `03_order_consent-requester` | **Step 2: Requester & Eligibility** | `Requester` | Select relationship (`Myself`, `My child`, `My mother`, `My father`, `My spouse`, `Someone else`). Dynamic eligibility banner shows 18+ requirement, authorization rules, or blocks/warns ineligible combinations (e.g., requesting Death Certificate for `Myself`). **Exit:** `← Back` / `Continue`. |
| **04** | `04_order_receiving` | **Step 3: Receiving / Fulfillment Option** | `Receiving` | Choose `Home delivery` (PH only, 3–8 working days after PSA release), `Branch pickup` (selected branches), `E-certificate` (digital), or `International` (explicit self-arranged courier notice + acknowledgment checkbox). Displays transparent total per copy. **Exit:** `← Back` / `Continue`. |
| **05** | `05_order_owner-details` | **Step 4: Certificate & Owner Details** | `Details` | Dynamic form tailored to selected document type (e.g., Sex at birth, Full name with `No middle name` toggle, Date of birth, Place of birth/event, Parents' names for Birth, Spouse names for Marriage, Purpose of request, Number of copies). **Exit:** Inline validation required before `Continue`. |
| **06** | `06_order_contact` | **Step 5a: Contact Information** | `Delivery & Verification` | Checkbox *"My information is the same as the certificate owner"* (auto-fills matching fields). Captures Requester full name, Mobile number (`+63`), Email address, and Requester DOB (18+ age validation). **Exit:** `← Back` / `Continue`. |
| **07** | `07_order_delivery-address` | **Step 5b: Delivery / Fulfillment Details** | `Delivery & Verification` | **Branching by Step 3:** (a) *Home delivery*: House/Street, Province, City/Municipality, Barangay, Postal Code (mock cascading dropdowns); (b) *Branch pickup*: Select pickup branch & view branch hours; (c) *E-certificate*: Confirm recipient email; (d) *International*: Destination country + courier acknowledgment & contact details. **Exit:** `← Back` / `Continue`. |
| **08** | `08_order_verification` | **Step 5c: Identity Verification (Simulated)** | `Delivery & Verification` | Explains privacy protection & requirements (1 accepted government-issued ID + camera). `Begin Verification` opens a simulated verification modal/state (select mock ID type → simulated check → `Verified` badge). Unlocks `Continue`. **Exit:** `← Back` / `Continue`. |
| **09** | `09_order_review-payment` | **Step 6: Review Your Request** | `Review` | Grouped summary cards (*Document*, *Requester & Receiving*, *Certificate Details*, *Contact & Delivery*, *Fee Breakdown*) with `[Edit]` jump-links that return to the corresponding step and preserve state. Requires checking both *Accuracy Confirmation* and *User Agreement & Privacy Policy*. **Exit:** `← Back` / `Proceed to Payment`. |
| **09b** | `09_order_review-payment` (Payment) | **Step 7: Payment (Simulated)** | `Payment` | Displays exact Amount Due (computed from document base fee × copies + fulfillment fee). Radio list: Credit/Debit Card, GCash, Maya, QR PH, Online Banking, Over-the-Counter (7-Eleven / Palawan). Dynamic instructions panel updates immediately per selection. `Pay ₱XXX.00` triggers simulated processing state (loading spinner ~1s) → Confirmation. |
| **09c** | `09_order_confirmation` | **Confirmation: Request Received** | Complete | Displays success icon, Estimated Delivery window, Payment Method, Email, Mobile No., Amount Paid, and generated Transaction/Reference ID. Persists mock order to `localStorage` so `Track this request` immediately displays its live status. **Exit:** `Track this request` or `Return to Home`. |

> **`[TO CONFIRM WITH TEAM]`:** Verify exact current PSAHelpline certificate base fees (e.g., ₱365.00 for Birth/Marriage/Death delivery vs. ₱420.00 for CENOMAR/CENODEATH vs. ₱300.00 branch pickup) against `original assets/` before finalizing mock pricing tables in Phase 0.

### 3.2 Secondary & Utility Screens (`10` – `14`)

| ID | Reference Tag | Screen Name | Core Features & Mock Behaviors |
| :--- | :--- | :--- | :--- |
| **10** | `10_track_order-status` | **Track Application / Order Status** | Input Reference/Transaction ID (with clickable sample IDs for usability testers + auto-lookup for orders placed during the current session). Displays visual status timeline (`Order Placed` → `Payment Verified` → `PSA Processing` → `Out for Delivery` / `Ready for Pickup` → `Completed`), estimated dates, and clear error state for unknown IDs. |
| **11** | `11_requirements_eligibility` | **Requirements & Eligibility** | Tabbed or filterable guide per certificate type showing who is eligible to request, accepted government IDs, authorization letter rules, and identity verification overview. |
| **12** | `12_fees_delivery` | **Fees, Delivery & Processing Times** | Transparent pricing matrix for all 5 documents across all 4 receiving options, typical processing timelines, common reasons for PSA delays (e.g., late registration, manual verification), and international courier disclaimer. |
| **13** | `13_help_faqs` | **Help Center & Interactive FAQs** | Real-time client-side keyword search, category filter pills (*Ordering*, *Payments*, *Delivery & Pickup*, *International*, *ID Verification*, *Delays*), accessible expandable accordions, and empty-search fallback state. |
| **14** | `14_support_contact` | **Contact Support & Authorization** | Support hotline `(02) 8737-1111` (Mon–Sat, 8:00 AM–5:00 PM), email/help channels, Pilipinas Teleserv PSA authorization notice, and a validated mock inquiry form with simulated submission confirmation. |

---

## 4. Functional & UX Requirements

### 4.1 Navigation, Stepper & Session Control
- **Global Header:** Persistent brand logo (`PSAHelpline.ph`), primary navigation links (`Services`, `Fees & Delivery`, `Requirements`, `Help & FAQs`, `Track Application`), and a clearly styled CTA button (`Start a Request`).
- **Wizard Header & Stepper:** During the ordering flow, display a focused header with `PSAHelpline.ph`, a `Save and Exit` button (saves draft to `localStorage` with confirmation toast/modal), and a responsive horizontal progress indicator showing completed, active, and upcoming stages plus textual progress (e.g., `Step 2 of 7 — Requester`).
- **Back/Next & Edit Navigation:** Every step after Step 1 must include a `← Back` button that preserves entered data. Clicking `[Edit]` on the Review screen navigates directly to the target step and allows returning cleanly without losing subsequent valid fields.
- **Draft Resume:** If an unfinished draft exists in `localStorage`, offer a non-intrusive banner on the Homepage or Step 1 to *Resume Draft* or *Start Fresh*.

### 4.2 Forms, Branching Logic & Client-Side Validation
- **Required Field Signifiers:** All required labels show a red asterisk (`*`) with `aria-required="true"`, accompanied by a subtle legend (`* indicates required field`).
- **Certificate-Type Branching:**
  - *Birth Certificate:* Owner name, sex at birth, DOB, birthplace (Province/City), Father's full name, Mother's maiden name, late registration toggle, purpose, copies.
  - *Marriage Certificate:* Husband's full name, Wife's maiden full name, Date of marriage, Place of marriage, purpose, copies.
  - *Death Certificate:* Deceased's full name, sex, Date of death, Place of death, purpose, copies.
  - *CENOMAR / CENODEATH:* Subject's full name, sex, DOB, birthplace, Father's & Mother's names, purpose, copies.
  - *(Exact field list to be cross-checked against `original assets/` during Phase 0.)*
- **Validation Rules:**
  - Validate on blur (after touch) and on `Continue` click; focus/scroll to the first invalid field on submit failure.
  - Specific rules: Philippine mobile format (`+63 9XX XXX XXXX`), valid email syntax, requester age ≥ 18 years, non-future dates for DOB/events, 4-digit PH postal code, and "No middle name" checkbox disabling/clearing middle name validation.
- **Dynamic Fee Calculation:** Automatically recalculate `unitFee × copies + fulfillmentFee` whenever document type, copy count (1–5 copies `[TO CONFIRM WITH TEAM]`), or receiving option changes, and display the live breakdown in the Review & Payment steps.

### 4.3 Mock Lookups & UI States
- **Mock Location Lookups:** Cascading Province → City/Municipality → Barangay dropdowns backed by a curated mock PH locations dataset (covering Metro Manila, major Luzon/Visayas/Mindanao cities, plus an "Other / Manual Entry" fallback so usability testers can always enter their own address).
- **Required UI States (Every Interactive View):**
  - **Default / Idle:** Clear hierarchy, helpful microcopy/placeholders.
  - **Validation Error:** Red border, inline error icon + plain-language fix instruction (`role="alert"`).
  - **Loading / Processing:** Simulated async feedback (e.g., 600–1200ms spinner on ID verification, payment submission, and order tracking lookup).
  - **Empty / Not Found:** Helpful guidance when FAQ search returns 0 results or Tracking ID is not found (with sample test IDs offered).
  - **Success / Confirmation:** Clear confirmation state with next actions.

### 4.4 Accessibility & Responsiveness
- **WCAG 2.1 AA Baseline:** Minimum 4.5:1 text contrast (3:1 for large text/UI components), visible keyboard focus rings (`focus-visible`), logical tab order, full keyboard operability for accordions/radios/modals, and semantic HTML landmarks (`header`, `nav`, `main`, `footer`).
- **Responsive Breakpoints:** Desktop-first layout (`1280px` / `1440px` primary evaluation viewports) that adapts cleanly to tablet (`768px`) and mobile (`375px–430px`) with no horizontal overflow.

---

## 5. HCI Evaluation Alignment

### 5.1 Heuristic Evaluation Support (Nielsen's 10 Heuristics)
The prototype is designed to be auditable against Nielsen's heuristics, especially:
- **Visibility of System Status:** Stepper, progress indicator, inline eligibility checks, tracking timeline.
- **Match Between System & Real World:** Plain-language labels, realistic PH address/payment options (GCash, Maya, 7-Eleven, Palawan), transparent courier terminology.
- **User Control & Freedom:** Universal `← Back`, `Save and Exit`, `[Edit]` links on Review, and draft reset.
- **Consistency & Standards:** Unified light theme, single font family, uniform button/input styles.
- **Error Prevention & Recovery:** Eligibility guardrails, `*` required markers, "No middle name" toggle, inline error guidance.

### 5.2 Task-Based Usability Testing Scenarios
The prototype must support end-to-end completion of these benchmark usability tasks so the team can record **Task Completion Rate**, **Time on Task**, **Error Count**, **Assistance Needed**, and **Post-Task Satisfaction (SUS / SEQ)**:

| Task ID | Persona Link | Scenario | Success Condition |
| :--- | :--- | :--- | :--- |
| **T1** | Aldous (Student) | Find the cost of a Birth Certificate and complete a self-request for Home Delivery paid via GCash. | Reaches Confirmation screen with generated Reference ID and correct fee. |
| **T2** | John (Cash Payer) | Request a Marriage Certificate for himself and choose Over-the-Counter (7-Eleven / Palawan) payment, then locate payment instructions. | Selects Marriage Certificate, views OTC instructions on Payment step, and completes mock order. |
| **T3** | Lebron (OFW) | Check international delivery requirements for a CENOMAR and identify whether courier booking is included. | Locates explicit self-arranged courier disclosure on Homepage / Fees or Step 3 without consulting FAQ blindly. |
| **T4** | All Personas | Track an existing order (or the order just placed in T1) and check its current fulfillment stage. | Enters Reference ID on Track Application page and reads the active timeline step. |
| **T5** | All Personas | Recover from a form mistake: go back from Review to edit a misspelled name or delivery address without losing other form inputs. | Uses `[Edit]` or `← Back`, updates field, returns to Review with all other data intact. |

### 5.3 "Before vs. After" Artifact Capture
- **"Before" Artifacts:** Sourced exclusively from `original assets/` (read-only baseline screenshots/captures).
- **"After" Artifacts:** Captured from the live prototype at identical desktop viewports (`1440×900` and `1280×800`) covering Homepage, Stepper/Form Validation, International Disclosure, Review/Payment, and Order Tracking.

---

## 6. Phased Delivery Milestones & Acceptance Criteria

| Phase | Milestone | Acceptance Criteria ("Definition of Done") |
| :--- | :--- | :--- |
| **Phase 0** | **Project Setup, Types & Mock Data** | TypeScript + Tailwind CSS app scaffolded; `.gitignore` isolates `original assets/`; all core TypeScript interfaces, fee tables, FAQ data, PH location mock data, and seed tracking orders implemented with zero TypeScript errors. |
| **Phase 1** | **Design System, Layout Shell & Homepage** | Unified light-mode Tailwind tokens configured; Global Header, Footer, Wizard Shell, and Stepper built; Homepage (`01`) matches all 8 wireframe sections with working CTAs and zero dead links. |
| **Phase 2** | **Core Ordering Flow (`02` – `09c`)** | All 7 wizard steps + Confirmation work end-to-end; branching logic works for all 5 document types and 4 receiving options; inline validation, `← Back`, `[Edit]` from Review, `Save and Exit`, simulated ID verification, dynamic fees, and `localStorage` order saving all pass manual walkthroughs. |
| **Phase 3** | **Secondary Pages (`10` – `14`) & Polish** | Order Tracker resolves both seed IDs and newly submitted orders; Requirements, Fees & Delivery, searchable FAQs, and Contact Support pages are complete; loading/error/empty states verified; WCAG AA contrast & keyboard navigation checked. |
| **Phase 4** | **Usability Test Readiness & HCI Capture** | All 5 benchmark usability tasks (T1–T5) pass end-to-end without console errors; "After" screenshots captured for the COMP 013 HCI evaluation report. |
