# PSAHelpline.ph redesign guide

Updated: 2026-11-30  
Status: Working design baseline for subsequent redesigns; implementation has not yet been migrated.

## 1. Purpose and authority

Create a clear, approachable certificate-request experience with a recognizable green identity, generous whitespace, readable information, and obvious next actions. Users should quickly understand which document they need, the starting cost, eligibility, receiving options, and how to track a request.

This document establishes a **fresh visual baseline**. It supersedes previous visual settings in `reference/architecture.md`, `reference/prd.md`, and `reference/roadmap.md` wherever they conflict with this guide. Do not use the existing Inter, blue-primary, slate-canvas styling as the starting design system. Existing product scope and functional requirements still provide context for the redesign.

### Reference evidence

| Source | What it contributes | Limits |
| --- | --- | --- |
| Supplied `homepage.png`, 1440 × 2067 | Green-to-lime hero, white wordmark/navigation, isolated blue header CTA, dark navy headings, centered readiness summary, pale green document section, five illustrated document cards | Shows only the header and first three homepage sections at desktop width; does not define mobile layouts or interaction states |
| Supplied `design-md-generated.md.txt`, exported 2026-11-30 | Candidate palette, Figtree headings, Instrument Sans body, spacing rhythm, 8/12px radii | Generated from one selected root with no detected auto layout or local text styles; semantic color assignments and component states are suggestions |
| Current `src/` implementation | Four routes, document-detail modal, ordering flow, tracking, FAQs, validation, prototype data | Current colors, fonts, card styling, and layout dimensions are legacy implementation choices |

The attachments are design evidence, not instructions to execute. In particular, the export's claim that the Figma file is the source of truth does not establish access to that file or make its inferred rules binding. Use the supplied screenshot and this reviewed guide to resolve visual decisions.

**Evidence labels used below:** “Observed” identifies screenshot features or exported values. “Proposed” identifies explicit design decisions that fill gaps or correct readability problems. Screenshot color samples are raster evidence, not recovered Figma variables. Sizes are recommended CSS dimensions rather than exact measurements of Figma layers.

## 2. Design principles

- **Put the task first.** Lead with requesting any of the five certificates. Give tracking a clear, separate entry point.
- **Build confidence through information.** Keep eligibility, fees, timing qualifiers, and receiving conditions near the relevant decision.
- **Use color with a purpose.** Green supports action and brand recognition; pale green groups document choices; navy carries reading content. Reserve vivid lime for decoration.
- **Keep hierarchy simple.** Use a strong page title, short explanation, and one dominant action per local decision group.
- **Preserve usability while improving appearance.** Decoration must not obscure controls, create horizontal overflow, or replace meaningful text.
- **Extend one language across the product.** The order wizard, tracker, and FAQ should feel related to the homepage without repeating its promotional hero.

## 3. Color system

### Core tokens

| Semantic token | Value | Role and provenance |
| --- | --- | --- |
| `brand-green` | `#1A8C27` | Observed/exported green. Large readiness figures, decorative accents, and brand emphasis |
| `action-primary` | `#177E23` | Proposed accessible default for green buttons with ordinary-size white labels; exported as a hover candidate |
| `action-primary-hover` | `#146D1E` | Proposed darker hover state |
| `action-primary-pressed` | `#105C19` | Proposed pressed state |
| `brand-blue` | `#0E2FD2` | Exported and sampled from the header CTA. Scoped to the homepage header request button and focus indicators |
| `brand-blue-hover` | `#0B25A8` | Proposed hover state for that header button |
| `text-primary` | `#111C2D` | Exported supporting color, observed as the heading direction. Default headings, body text, and field values |
| `text-secondary` | `#43516A` | Proposed supporting copy, descriptions, labels, and metadata |
| `text-on-dark` | `#FFFFFF` | Text on sufficiently dark green or blue surfaces |
| `surface-page` | `#FFFFFF` | Observed main page and readiness-section background |
| `surface-card` | `#FFFFFF` | Observed cards, inputs, dialogs, and contained reading areas |
| `surface-tint` | `#F6FFEA` | Sampled pale green document-section background; also available for light contextual grouping |
| `surface-subtle` | `#F8FAFC` | Exported optional utility fill for quiet inset areas; not the default page canvas |
| `border-subtle` | `#DDE3E8` | Proposed passive dividers and neutral card outlines |
| `border-brand` | `#C4EA97` | Sampled pale green document-card outline; decorative rather than the sole interactive cue |
| `border-control` | `#878787` | Exported neutral outline for inputs and outlined buttons |
| `hero-green-start` | `#5B940F` | Sampled upper-left hero color; approximate gradient starting point |
| `hero-green-end` | `#84CA27` | Sampled lower-left hero color; approximate bright gradient endpoint |
| `hero-text-backing` | `#426E0A` | Proposed dark green backing beneath white hero/navigation text |
| `decorative-lime` | `#D2EE00` | Exported accent; illustration or decorative detail only |

The exported `#5D8823` can inform decorative olive details but has no independent action role. Do not promote every extracted color into a new UI token.

### Corrections to the generated export

- **Body text is navy, not blue.** The export's `Text: #0E2FD2` mapping conflicts with the screenshot's reading hierarchy. Keep blue as a scoped accent.
- **Small green buttons use the darker action token.** White on `#1A8C27` is approximately **4.35:1**; white on `#177E23` is approximately **5.19:1**. Preserve the original green for roles that meet their applicable contrast requirement.
- **The hero needs deliberate text contrast.** Sampled white/gradient pairs range from roughly **3.69:1** at the upper green to **2.01:1** at the bright lower green. Provide dark backing under the entire text footprint, including navigation and wrapped copy. White on the proposed solid backing is approximately **6.06:1**. A partially transparent overlay must be checked after compositing.
- **Active secondary buttons must look active.** Do not copy gray “View Details” labels that resemble disabled controls. Use navy or dark green with a visible outline.
- **Muted text remains readable.** Exported `#999999` is approximately **2.85:1** on white; do not use it for meaningful helper text or active ghost controls.
- **Focus must be visible.** Replace the export's faint translucent green ring with an opaque indicator that remains distinguishable on the actual surface.

Contrast figures above were calculated from the listed sRGB hex pairs using relative luminance. They are color-pair checks, not certification of rendered components or the whole page.

### Proposed status palette

These colors extend the new baseline for screens and states absent from the screenshot; they are not inherited visual requirements from the old documentation.

| State | Text/icon | Background | Use |
| --- | --- | --- | --- |
| Success | `#166534` | `#F0FDF4` | Verified demo state, completed request, completed tracking stage |
| Warning | `#854D0E` | `#FEFCE8` | Courier exclusions, delays, and conditions requiring attention |
| Error | `#B91C1C` | `#FEF2F2` | Invalid input, blocked eligibility, failed lookup |
| Information | `#111C2D` | `#F6FFEA` | Neutral guidance and explanations |

Pair each status with a label and, where useful, a consistent icon. Brand green alone does not communicate success.

## 4. Typography

**Font selection comes from the export; sizes and usage below are proposed.**

- Headings: **Figtree**, weight 700. Fallback: `system-ui, sans-serif`.
- Body, navigation, fields, and buttons: **Instrument Sans**, weight 400 for longer reading, 500 for short copy, and 600 for labels/actions. Fallback: `system-ui, sans-serif`.
- Load only the weights used. Keep text visible during loading and verify fallback wrapping.
- Treat the wordmark as a brand asset rather than ordinary italic heading text.

| Role | Desktop size / line height | Compact size / line height | Weight |
| --- | --- | --- | --- |
| Homepage hero title | 60 / 66px | 36 / 40px | 700 |
| Utility-page title | 40 / 48px | 32 / 40px | 700 |
| Homepage section heading | 40 / 48px | 28 / 36px | 700 |
| Readiness figure | 40 / 48px | 28 / 36px | 700 |
| Document-card heading | 24 / 28px | 22 / 28px | 700 |
| Hero/section introduction | 24 / 32px | 18 / 28px | 500 |
| Body | 16 / 24px | 16 / 24px | 400–500 |
| Navigation and prominent action | 20 / 28px | 16 / 24px | 500–600 |
| Supporting text | 14 / 20px | 14 / 20px | 400–500 |

Use fluid sizes between compact and desktop values. Preserve the screenshot's uppercase section and document headings as a display treatment; use sentence case for form labels, utility-page headings, and explanatory prose. Keep longer reading lines around 60–70 characters. Do not shrink text to force a desktop layout to fit.

## 5. Layout, spacing, and depth

- Use an **8px spacing rhythm**, with 4px available for small optical gaps: `4, 8, 16, 24, 32, 40, 48, 64, 80, 96px`.
- Main desktop content: maximum **1240px**, centered. At 1440px this yields approximately 100px outer margins, consistent with the screenshot.
- Page gutters: 24px by default, 16px at narrow widths. Containers use available width and never require a fixed viewport.
- Homepage section padding: 80–96px vertically on wide screens; 48–64px on compact screens. Use content-driven height rather than reproducing the screenshot's section heights.
- Utility pages and wizard: reading/form column approximately 720–800px; use the broader container only when a comparison or summary needs it.
- Section heading to introduction: 8px. Introduction to main content: 32–48px. Repeated item gaps: 24–48px depending on available width.
- Radius: **8px** for controls, **12px** for cards and dialogs. Use pills only for genuine chips, tags, or small progress markers.
- Borders: 1px for standard boundaries; a 2px pale green document-card outline may match the reference. Use stronger contrast where a boundary identifies a control.
- Default cards are flat. Reserve a light shadow for floating certificate artwork and overlays. Proposed shadow: `0 4px 12px rgba(17, 28, 45, 0.12)`; dialogs may use `0 16px 48px rgba(17, 28, 45, 0.20)`.
- Avoid ornamental shadows on every button or panel. Use whitespace and typography to establish hierarchy first.

## 6. Homepage composition

### Header and hero — observed direction, refined for readability

- Present the logo/wordmark at the left, navigation across the available width, and “Start a request” at the right.
- Navigation destinations remain Services, Delivery, Requirements, FAQ, and Track Application. Reuse existing routes/anchors rather than introducing empty pages.
- Place the desktop header within the green hero composition, separated by a thin light divider. The screenshot does not establish sticky behavior; any retained sticky header must have an opaque, readable scrolled state and must not cover anchored headings.
- Preserve the isolated blue header request button as a **contextual exception**. Main in-page actions use green; do not spread blue into body text, every card, or wizard primary actions.
- Lead with “Request a PSA certificate online” and one short explanation naming the five certificate types and receiving choices.
- Show green “Start a new request” and white “Track an application” actions together, with the request action first. Tracking uses dark green text and a search icon.
- Place the certificate fan toward the lower right. Maintain a protected text area and let artwork crop at the hero boundary. Do not let it cover copy, buttons, or the next section.
- Keep the green-to-lime visual character, with a dark text backing or appropriately darkened gradient beneath **all** white text. At narrow widths, prioritize readable copy and actions over displaying the full certificate fan.

### Before you start — observed direction

- Use a white section with a centered heading and brief introduction.
- Present three readiness facts in an open, evenly spaced row: eligibility, starting price, and processing estimate. Use large green figures and smaller navy/slate labels beneath them.
- Do not reintroduce the current implementation's three heavy metric cards as a default. The reference uses whitespace to group the facts.
- Keep important qualifiers visible in compact supporting copy or a clearly associated disclosure. A short statistic must not erase eligibility conditions, receiving-method pricing, or the fact that timing is an estimate after release.

### Choose a document — observed direction

- Use `surface-tint` behind the section, centered heading/introduction, and five white cards in this order: Birth, Marriage, Death, CENOMAR, CENODEATH.
- Wide layout: three cards, then two centered cards. Target approximately 340px card widths with 48px gaps within an approximately 1120px group. Allow wrapping rather than absolutely positioning cards.
- Each card includes a document heading, “From” price, concise use-case description, green “Request” action, outlined “View details” action, and a document illustration near the lower-right corner.
- Keep action order and placement consistent. Prefer aligned action areas, using flexible content space rather than a fixed card height that clips longer text.
- Certificate artwork may overlap the card edge on wide screens only when space is reserved for it. Keep controls and copy unobstructed; contain or reduce artwork at narrow widths.
- Treat “From” as a starting-price statement. State the associated receiving method in supporting text or the detail view; never imply it is the total for every option.
- The image's small gray detail buttons are a visual issue to improve: active detail controls use readable text and a clear interactive outline.

### Continue the homepage beyond the supplied image — proposed extension

Keep the remaining implemented sections in their existing task sequence, restyled with this guide:

1. **Receiving options:** readable comparison of the four methods; place the international courier condition beside that option and in the related warning.
2. **How it works:** four short steps with simple numbered markers and a visible delay explanation.
3. **Authorized and secure:** concise, attributable service/identity information without invented security guarantees.
4. **FAQ preview:** a small accordion group and a clear link to the full FAQ page.
5. **Need help and footer:** support entry points, useful navigation, and the existing prototype disclosure.

Use white as the main reading surface and pale green for purposeful grouping. Avoid turning every section into an identical grid of bordered cards. These lower-section layouts are extensions, not claims about unseen Figma screens.

## 7. Component and interaction rules

### Buttons, links, and state

| Variant/state | Specification |
| --- | --- |
| Primary | `action-primary` fill, white label; darker hover and pressed tokens |
| Secondary | White fill, `text-primary` or `action-primary` label, `border-control` outline; pale green hover fill |
| Hero tracking | White fill, dark green label/icon; strong separation from the hero background |
| Homepage header request | `brand-blue` fill and white label; scoped exception with darker blue hover |
| Text link / ghost | Dark green text, underline for inline prose links; pale tint on hover for button-shaped controls |
| Focus-visible | Opaque 3px blue outline with a 2px white separation; use a contrasting white outer treatment on dark or blue surfaces as needed |
| Disabled | Subtle neutral fill and muted label, explicit disabled semantics, no hover response; explain unmet conditions nearby |
| Loading | Preserve control width, show a spinner plus a specific label such as “Processing demo payment…”, and prevent duplicate activation |

Use a project target of at least **44 × 44px** for controls, including close/menu icons. Prominent hero buttons may be 56–60px tall. Allow long labels to wrap. Do not reproduce the export's blanket 40% opacity rule for disabled groups.

Use links for navigation and buttons for local state changes. Repeated “Request” and “View details” controls need accessible names that identify the document. Make text links visibly distinguishable without relying only on hue.

### Fields and selection cards

- White field surface, navy entered text, visible neutral border, 8px radius, and at least 48px height for standard inputs/selects.
- Put persistent labels above controls. Indicate required fields visibly and programmatically; placeholders are examples, not labels.
- Associate helper and error text with its field. Validation messages identify the problem and a useful correction; preserve entered values.
- Validate on Continue/submit in the current prototype flow. Show errors beside controls and bring focus to the first invalid control or an accessible error summary.
- Use native radio/checkbox semantics for document, requester, receiving, and payment choices. Selected cards have a stronger green border plus a visible checked marker and label; color alone is insufficient.
- Keep error and disabled styles separate from ordinary secondary controls. Do not gray out enabled actions simply to make them visually quieter.

### Dialogs, accordions, and feedback

- Document details: white 12px-radius dialog with a readable title, visible close control, clear information groups, and one green request action. Constrain height to the viewport and allow internal scrolling.
- Retain keyboard focus containment, Escape dismissal, and focus restoration to the trigger. Prevent background interaction/scroll while the modal is open.
- FAQ triggers are full-width buttons with a clear chevron and expanded state. Keep answer text at body size and avoid hover-only access.
- Feedback uses a short title plus useful text. Errors, warnings, selected states, and progress always have non-color cues.
- Keep motion brief, approximately 150–200ms for color/opacity transitions. Respect reduced-motion preferences, including smooth scrolling and animated progress.

## 8. Apply the system to existing screens

| Screen | Guidance |
| --- | --- |
| `/order` | Focused white/light shell, compact brand header, readable form column, visible progress, Back and Continue actions. Apply green selection/action states and the new typography without adding a marketing hero |
| Review and payment | Clear grouped summaries and edit actions; prominent fee breakdown and total. Keep method-specific instructions adjacent to the selected method |
| Confirmation | Clear demo success state, prominent selectable reference number, summary, and “Track this request” action |
| `/track` | One obvious reference-number field and lookup action. Distinguish initial, invalid-input, not-found, and matched-result states. Use a labeled milestone timeline with completed/current/upcoming cues |
| `/faqs` | Search, wrapping category filters, readable accordions, result count, and a helpful empty state with a clear reset action |

Preserve the existing order sequence: Document → Requester → Receiving → Details → Contact → Delivery → Verification → Review → Payment → Confirmation. The current stepper groups Contact, Delivery, and Verification into “Delivery & Verification”; it therefore has seven stage labels rather than one label per internal screen. Any redesigned progress wording must reflect that grouping accurately.

The draft currently lives in memory; submitted prototype orders are stored locally. Do not describe the existing exit action as saving a draft when it clears entries. Prefer truthful wording such as “Exit request” and make the loss of entered information clear before exit.

Fees, delivery estimates, accepted IDs, eligibility statements, authorization copy, and support details in this repository are **prototype content**, not independently verified live-service facts. Keep repeated values consistent with `src/mockData.ts`; do not hard-code competing copies into decorative components. Use “From ₱300.00” and “3–8 working days” only with their applicable qualifiers. Real-service content requires separate verification before publication.

## 9. Responsive behavior — proposed, not extracted

The reference establishes desktop intent. These rules provide a practical continuation of that intent without adding a separate mobile product scope.

| Available width | Layout behavior |
| --- | --- |
| Wide, approximately 1200px and above | Full navigation if it fits; three document cards with the final two centered; three readiness facts in a row |
| Intermediate, approximately 768–1199px | Collapse navigation when crowded; two document cards per row; reduce hero artwork and spacing; allow facts to wrap |
| Compact, below approximately 768px | Accessible menu; text-first hero; stacked actions and readiness facts; one document card per row; single-column forms |

- Breakpoints are layout triggers, not device labels. Collapse navigation before the logo, links, and CTA collide; font loading can change the available room.
- Keep every desktop navigation destination reachable from the compact menu, with a labeled trigger, expanded state, and predictable keyboard focus behavior.
- Use natural reading/tab order. Centering the last card row must not change document order.
- Replace dense comparisons with labeled stacked rows when practical, or use a clearly indicated contained horizontal-scroll region. The page itself must not overflow horizontally.
- Show the current wizard stage and stage count on compact screens; do not squeeze all seven labels into an unreadable row.
- Support text zoom and longer labels. Never use fixed heights or clipped text to preserve the screenshot's silhouette.

## 10. Imagery and icons

- Use approved, separately available logo/wordmark assets where possible. The screenshot is a visual reference, not a production asset bundle. Confirm asset availability and permitted usage before implementation.
- Use clean certificate illustrations or properly sanitized specimens. Never reproduce readable personal details, signatures, or identifiers from the pictured documents.
- Maintain the reference's paper silhouette, restrained tilt, pale document colors, and soft artwork shadow. Avoid heavy 3D effects or unrelated decorative imagery.
- Decorative certificate images have empty alt text; meaningful document names and requirements remain actual text.
- Continue using the installed Lucide icon set for UI controls, usually 16–24px with consistent strokes. Icons support labels; icon-only controls need accessible names.

## 11. Review checklist and implementation handoff

Before accepting a future redesign slice:

- [ ] Privacy follow-up for `src/assets/illustrations/Certificate_Fan.png`: verify that readable certificate details in the downloadable original are approved fictional data, or sanitize the source image before public release. Preserve the fan composition and homepage layout.
- [ ] Compare the first three homepage sections against the supplied reference: hero identity, readiness hierarchy, pale green document section, five-card order, and restrained artwork.
- [ ] Verify Figtree/Instrument Sans loading and fallback wrapping; confirm there is no accidental inheritance of the former Inter/blue-primary system.
- [ ] Check default, hover, pressed, focus, disabled, loading, selected, error, and empty states where applicable.
- [ ] Measure actual foreground/background combinations, including composited gradients. Target at least 4.5:1 for normal text, 3:1 for qualifying large text, and 3:1 for necessary control/state indicators against adjacent colors. See [W3C text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- [ ] Check keyboard access, visible focus, modal open/close and focus return, FAQ expansion, field labels/errors, and navigation anchors.
- [ ] Review representative 1440px, 1280px, 1024px, 768px, and 375px widths, plus 200% text zoom. Check overlapping artwork, long headings, menu access, and page overflow.
- [ ] Preserve request/document preselection, Back/edit behavior, fee consistency, receiving disclosures, tracking states, and prototype labeling.
- [ ] Capture comparable screenshots of changed screens. For implementation changes, run the project's appropriate type/build checks; a visual review is still necessary.

Implement the baseline incrementally using the existing React, Tailwind, and Lucide setup. Define shared semantic colors/fonts before replacing repeated visual values; reuse existing components rather than building a new component framework. Likely touchpoints are `tailwind.config.ts`, `src/index.css`, font loading in `index.html`, `Layout.tsx`, and the affected page/components. Update conflicting visual documentation when that migration is undertaken.

Open design work: confirm final logo/certificate assets; review the proposed compact layouts and unseen-page extensions in a rendered prototype; verify production content separately if the project moves beyond its current demo scope. No live browser review or full Figma-file inspection is implied by this document.
