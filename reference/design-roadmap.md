# Design & Implementation Roadmap (Visual Redesign Migration)
## PSAHelpline UI/UX Frontend Redesign (`psahelpline.ph`)

| Metadata | Details |
| :--- | :--- |
| **Course / Project** | COMP 013 – Human-Computer Interaction (Culminating Project) |
| **Authoritative Design Specs** | [design.md](../design.md) · [01_homepage_hero-readiness-documents.jpg](./figma-design/01_homepage_hero-readiness-documents.jpg) · [02_homepage_receiving-options-frame.png](./figma-design/02_homepage_receiving-options-frame.png) |
| **Functional Specs** | [prd.md](./prd.md) · [architecture.md](./architecture.md) · [roadmap.md](./roadmap.md) |
| **Migration Scope** | Visual & UX redesign of the existing 4-route React + TypeScript + Tailwind prototype (`/`, `/order`, `/track`, `/faqs`) — **supersedes legacy Inter / blue-primary / slate-canvas styling** |
| **Hard Boundary** | `original assets/` is strictly **read-only, untracked, and gitignored** — never copy its HTML, CSS, layout, or visual hierarchy |

---

## 1. Design Alignment Summary

Per [design.md](../design.md), this roadmap migrates the working prototype to the approved **green-identity, white-canvas, navy-typography** redesign while keeping all functional requirements, 9 HCI fixes, and usability tasks (`T1`–`T5`) intact.

### 1.1 Saved Figma Reference Mapping (`reference/figma-design/`)

| Saved Reference File | Screens / Sections Covered | Key Visual & Layout Directives |
| :--- | :--- | :--- |
| [01_homepage_hero-readiness-documents.jpg](./figma-design/01_homepage_hero-readiness-documents.jpg) | Homepage Header, Hero, **Before You Start**, **Choose a Document** | Green-to-lime hero (`#5B940F` → `#84CA27`) with dark green text backing (`#426E0A`) for ≥ 4.5:1 white text contrast; white wordmark/nav; isolated blue header CTA (`#0E2FD2`); green `Start a new request →` + white `Track an application` hero CTAs; fanned certificate artwork at lower right; open white **Before You Start** readiness row (`18+ and authorized`, `From ₱300.00`, `3–8 working days` in large green figures); pale-green (`#F6FFEA`) **Choose a Document** section with 5 illustrated white cards (3 top row: Birth, Marriage, Death; 2 centered bottom row: CENOMAR, CENODEATH). |
| [02_homepage_receiving-options-frame.png](./figma-design/02_homepage_receiving-options-frame.png) | Homepage **Receiving Options** frame | Centered uppercase navy heading (`RECEIVING OPTIONS`), supporting subtitle (`Compare availability, timing, cost, and responsibilities.`), and a clean centered bordered container card on white/subtle surface — extended per `design.md §6` with the 4-method comparison table and explicit amber International courier disclosure. |

### 1.2 Core Visual Tokens (Locked from `design.md`)

| Category | Token / Value | Usage Rule |
| :--- | :--- | :--- |
| **Primary Action (Green)** | `action-primary: #177E23` · hover `#146D1E` · pressed `#105C19` | Default for all primary buttons (white text ≈ 5.19:1 contrast). Reserve `brand-green: #1A8C27` for large readiness figures & brand accents. |
| **Scoped Header Accent (Blue)** | `brand-blue: #0E2FD2` · hover `#0B25A8` | **Contextual exception only:** Homepage header `Start a Request` button and opaque `3px` `focus-visible` outlines. Do not spread blue to body text, cards, or wizard CTAs. |
| **Typography & Surfaces** | Headings: **Figtree (700)** · Body/UI: **Instrument Sans (400/500/600)** · `text-primary: #111C2D` · `text-secondary: #43516A` | Main page canvas `#FFFFFF`, pale-green grouping `#F6FFEA`, quiet inset `#F8FAFC`, borders `#DDE3E8` (subtle), `#C4EA97` (document card), `#878787` (controls/inputs). |
| **Hero Gradient & Contrast** | `#5B940F` → `#84CA27` with `#426E0A` backing beneath all white text | Guarantees ≥ 6.0:1 contrast behind white hero headline, nav links, and wrapped copy. Decorative lime `#D2EE00` for illustration accents only. |
| **Status Palette** | Success `#166534`/`#F0FDF4` · Warning `#854D0E`/`#FEFCE8` · Error `#B91C1C`/`#FEF2F2` · Info `#111C2D`/`#F6FFEA` | Always pair color with an explicit text label and icon. |
| **Layout & Controls** | 8px spacing rhythm · `1240px` max desktop width · `720–800px` wizard/utility column · `8px` control radius · `12px` card/dialog radius · `≥ 44×44px` controls (`48px` inputs) | Flat cards by default; reserve light shadows (`0 4px 12px rgba(17,28,45,0.12)`) for certificate artwork and `0 16px 48px rgba(17,28,45,0.20)` for dialogs. Active secondary buttons (`View Details`) must use readable dark navy/green text + visible `#878787` outline (never faded gray). |

---

## 2. Asset Extraction Plan & Repo Hygiene

### 2.1 Curated Assets Already Staged in `src/assets/`
The following clean assets are already present in `src/assets/` and ready for use during implementation:

| Target Asset Path | Role | Usage & Privacy Rule |
| :--- | :--- | :--- |
| `src/assets/branding/psahelpline-logo.svg` | Header & Footer wordmark/emblem | Treat as brand asset (not italic heading text); verify legibility on both green hero and white utility headers. |
| `src/assets/branding/psa-logo.png` | Authorized & Secure trust card | Pair with Pilipinas Teleserv authorization copy. |
| `src/assets/illustrations/Certificate_Fan.sanitized.png` | Homepage Hero lower-right artwork | **Use the `.sanitized.png` version** (not raw `Certificate_Fan.png`) so no readable personal details or signatures are exposed (`design.md §11`). Use `alt=""` (decorative). |
| `src/assets/illustrations/birth-certificate.svg`, `marriage-certificate.svg`, `death-certificate.svg`, `cenomar.svg`, `cenodeath.svg` | 5 Homepage Document Cards | Render at lower-right corner of each card with reserved space so controls/copy are never obstructed; `alt=""` (decorative). |

### 2.2 Optional Raw Asset Extraction (`original assets/` → `src/assets/payments/`)
If the team wants official payment badges on Step 8 (`Payment`) in Slice D4, copy **only** these raw image files once into `src/assets/payments/` (never import directly from `original assets/`):
- `gcash.png`, `maya.png`, `qrph.png`, `card.png`, `7-eleven.png`, `bancnet.png`

### 2.3 Explicit "DO NOT COPY" Rules (`original assets/`)
- **NEVER** copy or reuse scraped HTML, CSS (`app.css`), JavaScript (`livewire.min.js`, `flux.min.js`, analytics scripts), or page layouts from `original assets/`.
- **NEVER** reproduce the old site's alternating dark/light sections, unreliable testimonials, Birth-Certificate-only hero headline, hidden fees, or broken GCash GLife button.
- **NEVER** import any path under `original assets/` from `src/` or `public/`.

### 2.4 Git & Build Boundary Policy
- **`original assets/`:** Remains read-only, untracked in Git, listed in `.gitignore`, and excluded from `tsconfig.json` (`include: ["src"]`), `tailwind.config.ts`, and `vite.config.ts`.
- **`reference/figma-design/`:** **Commit to Git** as lightweight (~79 KB total) team design references so all 4 group members and reviewing agents share identical visual targets. Because `tsconfig.json` only includes `src/` and Vite ignores `reference/`, committing `reference/figma-design/` has zero impact on builds.

---

## 3. Phased Design Implementation Roadmap

Execute **one slice per prompt** in strict order. Do not advance to the next slice until all verification gates pass.

### Slice D1 — Design Tokens, Fonts & Global Base Styles
- **Figma / Spec Reference:** `design.md §3, §4, §5, §7`
- **Target Files:** `index.html`, `tailwind.config.ts`, `src/index.css`
- **Depends on:** Approval of this roadmap.
- [x] Load **Figtree (700)** and **Instrument Sans (400, 500, 600)** via Google Fonts in `index.html` (replacing `Inter`) with `display=swap` so text stays visible during load.
- [x] Extend `tailwind.config.ts` with semantic color tokens (`brand-green`, `action-primary`, `action-primary-hover`, `action-primary-pressed`, `brand-blue`, `brand-blue-hover`, `text-primary`, `text-secondary`, `surface-tint`, `surface-subtle`, `border-subtle`, `border-brand`, `border-control`, `hero-green-start`, `hero-green-end`, `hero-text-backing`, `decorative-lime`), `fontFamily` (`heading: Figtree`, `sans: Instrument Sans`), and restrained shadows (`artwork`, `dialog`).
- [x] Update `src/index.css` to `#FFFFFF` page canvas, `#111C2D` default text, opaque `3px` `#0E2FD2` `focus-visible` ring with `2px` white offset (plus dark-surface contrast variant), and `@media (prefers-reduced-motion: reduce)` support.
- [x] **Verification Gate:** `npx tsc --noEmit` passes (0 errors); verify fonts load in DevTools and `git status` confirms `original assets/` remains untracked/clean.

### Slice D2 — Homepage Header, Hero, Readiness Strip & 5-Card Document Grid
- **Figma / Spec Reference:** [01_homepage_hero-readiness-documents.jpg](./figma-design/01_homepage_hero-readiness-documents.jpg) · `design.md §6, §7, §9, §10`
- **Target Files:** `src/components/Layout.tsx`, `src/pages/HomePage.tsx`, `src/components/DocumentModal.tsx`
- **Depends on:** Slice D1.
- [ ] Update `Layout.tsx` to support two header modes:
  - **Homepage integrated hero header:** Transparent over the `#426E0A` / green hero backing, white `PSAHelpline.ph` brand mark, white nav links (`Services`, `Delivery`, `Requirements`, `FAQ`, `Track Application`), thin light bottom divider, and isolated blue `Start a Request` CTA (`#0E2FD2`).
  - **Utility page header (`/track`, `/faqs`):** Clean white surface, dark navy links, green `Start a Request` CTA, and accessible compact mobile menu (`≥ 44×44px` trigger, keyboard focusable, all 5 nav destinations reachable).
- [ ] Rebuild `HomePage.tsx` Sections 1–3 for visual parity with `01_homepage_hero-readiness-documents.jpg`:
  1. **Hero:** Green-to-lime gradient with `#426E0A` readable backing behind all white text, 60px Figtree headline, concise subcopy naming all 5 certificates, green `Start a new request →` (`#177E23`) + white `Track an application` (dark green text + search icon), and `Certificate_Fan.sanitized.png` anchored lower-right with protected text area and clean boundary crop.
  2. **Before You Start (`#before-you-start`):** Open white section (no heavy bordered metric boxes), centered uppercase Figtree heading, 3 evenly spaced readiness stats (`18+ and authorized`, `From ₱300.00`, `3–8 working days`) in large `#1A8C27` figures with navy/slate labels and compact qualifiers.
  3. **Choose a Document (`#documents`):** `#F6FFEA` pale-green section, centered uppercase heading, 5 white `12px`-radius cards (`2px` `#C4EA97` border) arranged 3-on-top + 2-centered-bottom on wide screens (`~1120px` group, wrapping cleanly on smaller widths). Each card shows uppercase Figtree title, `From ₱...` starting price, concise description, green `Request` button + high-contrast outlined `View Details` button (accessible names identifying the document), and the matching `src/assets/illustrations/*.svg` near lower-right without obstructing buttons.
- [ ] Restyle `DocumentModal.tsx` to `12px` radius, `0 16px 48px rgba(17,28,45,0.20)` shadow, `#177E23` primary request CTA, `≥ 44×44px` close button, and body scroll lock while open (preserving existing Escape + Tab focus trap + focus return).
- [ ] **Verification Gate:** `npx tsc --noEmit` passes; side-by-side visual parity check against `reference/figma-design/01_homepage_hero-readiness-documents.jpg` at `1440px` and `1280px`; check hero text contrast and modal keyboard behavior.

### Slice D3 — Homepage Lower Sections (Receiving Options through Footer)
- **Figma / Spec Reference:** [02_homepage_receiving-options-frame.png](./figma-design/02_homepage_receiving-options-frame.png) · `design.md §6`
- **Target Files:** `src/pages/HomePage.tsx`, `src/components/Layout.tsx` (Footer)
- **Depends on:** Slice D2.
- [ ] Restyle **Receiving Options (`#receiving`)** to match `02_homepage_receiving-options-frame.png`: centered uppercase Figtree heading, supporting copy, clean white bordered container (`12px` radius, `#DDE3E8` border) housing the 4-method comparison table (stacked/scrollable safely on narrow viewports) + explicit `#FEFCE8`/`#854D0E` amber International self-arranged courier callout + dark-green `Start a request →` link.
- [ ] Restyle **How It Works**, **Authorized & Secure** (using `src/assets/branding/psa-logo.png`), **FAQ Preview (`#faqs`)**, **Need Help? (`#need-help`)**, and **Footer** using alternating `#FFFFFF` / `#F6FFEA` / `#F8FAFC` visual rhythm, green action links, navy headings, and zero legacy slate/blue styling.
- [ ] **Verification Gate:** `npx tsc --noEmit` passes; visual check against `reference/figma-design/02_homepage_receiving-options-frame.png`; verify all cross-route header anchors (`#before-you-start`, `#documents`, `#receiving`) scroll cleanly without being covered.

### Slice D4 — Ordering Wizard Visual & UX Migration (`/order`)
- **Figma / Spec Reference:** `design.md §7, §8`
- **Target Files:** `src/pages/OrderFlowPage.tsx`, `src/pages/order/OrderMiddleSteps.tsx`, `src/pages/order/OrderFinalSteps.tsx`, `src/components/Stepper.tsx`, `src/components/FormField.tsx`
- **Depends on:** Slice D3.
- [ ] Restyle `/order` shell (`720–800px` centered column on clean light surface, compact brand header, `psahelpline-logo.svg`).
- [ ] **Truthful Exit Wording (`design.md §8`):** Rename `"Save and Exit"` to **`"Exit request"`** and make the confirmation prompt clearly state that entered information will be cleared (since the draft lives in memory).
- [ ] Restyle `Stepper.tsx` to green active/completed indicators (`#177E23` / `#166534`) with compact stage readout on narrow screens (`Step X of 7 — Stage Name`).
- [ ] Restyle `FormField.tsx` and all wizard controls to `48px` min-height, `8px` radius, `#878787` neutral borders, `#177E23` selected card borders + visible checked markers, and status tokens (`#B91C1C`/`#FEF2F2` errors, `#854D0E`/`#FEFCE8` warnings, `#166534`/`#F0FDF4` verified/confirmation states).
- [ ] Move focus to the first invalid control (or accessible error summary) when submit-time validation fails on `Continue`.
- [ ] Optional: display extracted payment badges (`src/assets/payments/*.png`) on Step 8 if approved by the team.
- [ ] **Verification Gate:** `npx tsc --noEmit` passes; complete `T1`, `T2`, `T3`, and `T5` end-to-end; verify zero legacy `blue-700` wizard buttons remain.

### Slice D5 — Order Tracker, FAQs, Responsive QA & Doc Sync
- **Figma / Spec Reference:** `design.md §8, §9, §11`
- **Target Files:** `src/pages/TrackOrderPage.tsx`, `src/pages/HelpFaqsPage.tsx`, `reference/prd.md`, `reference/architecture.md`
- **Depends on:** Slice D4.
- [ ] Restyle `TrackOrderPage.tsx` (`/track`) with Figtree/Instrument Sans typography, `48px` Reference Number input, green `Check Status` CTA, clearly differentiated initial/invalid/not-found/matched states, and green/navy 5-stage milestone timeline.
- [ ] Restyle `HelpFaqsPage.tsx` (`/faqs`) with `48px` search input, green active category chips, full-width accessible accordions (`16px` body answer text), and clean empty state with green `Clear filters` action.
- [ ] Complete `design.md §11` review checklist across `1440px`, `1280px`, `1024px`, `768px`, and `375px` widths + 200% zoom (no horizontal page overflow, unobstructed document card artwork, working compact menu).
- [ ] Sync updated visual tokens (`Figtree` / `Instrument Sans`, green primary + scoped blue header CTA, `"Exit request"` label) into [prd.md](./prd.md) and [architecture.md](./architecture.md) so planning docs remain consistent.
- [ ] **Final Verification Gate:**
  - `npx tsc --noEmit` and `npm run build` pass with **0 errors**.
  - `git status` confirms `original assets/` is untracked/ignored and zero imports reference `original assets/`.
  - `T1`–`T5` pass cleanly and updated "After" screenshots are captured for the COMP 013 ACM HCI paper.
