# Credix Design System (`DESIGN.md`)

> Design direction and visual specification for **Credix**, a peer-to-peer (P2P) lending platform connecting Bangladeshi small-business borrowers and everyday individual lenders.
> Grounded in [PRODUCT.md](file:///Users/alvi/Documents/credix/PRODUCT.md).

---

## 1. Design Read, Voice, and Liveliness Dials

**Design Read:**
Reading this as: a dual-sided peer-to-peer lending web application and public portal for Bangladeshi small-business borrowers and everyday lenders, in a calm, archival-ledger bank-grade style, dial `ENERGY 1 / RHYTHM 2 / MOTION 1`.

| Dial | Setting | What It Means for Credix |
| --- | --- | --- |
| **ENERGY** | `1` (Calm) | Financial decisions require low cognitive load, plain evidence, and zero hype. No neon accents, no purple gradients, and no floating hero cards. |
| **RHYTHM** | `2` (Balanced) | Signed-in dashboards and ledgers stay predictable for fast scanning. Public and explainer pages vary composition deliberately between asymmetric text-plus-ledger splits and structured comparison tables. |
| **MOTION** | `1` (Restrained) | Functional transitions only: hover/active button feedback, focus rings, modal/drawer open-close, and subtle funding progress transitions. No floating loops, no scroll-jacking, and full `prefers-reduced-motion: reduce` support. |

### Levers & Identity Motif

- **One focal point per screen:**
  - *Borrower Dashboard:* Next installment due and current loan/verification status.
  - *Lender Dashboard:* Available balance versus active committed capital and upcoming repayments.
  - *Loan Detail Page:* Consented repayment capacity breakdown alongside the fractional funding bar.
- **One deliberate accent:** Burnished Brass (`--accent-primary`) is reserved strictly for milestone markers (Trust Ladder levels, pending human review cues) and never applied as general decoration.
- **Identity motif ("Passbook Ledger Rules & Tabular Alignment"):** Crisp `1px` horizontal hairline dividers, right-aligned tabular `৳` figures, and 2-column key-value audit strips modeled after physical Bangladeshi bank passbooks and official ledgers rather than consumer-crypto cards.
- **Tone of copy:** Direct, plain English (with Bengali script support where localized), concrete numbers, and explicit risk disclosures. Never use hype vocabulary (*revolutionary*, *seamless*, *AI powered*, *effortless*), generic CTAs (*Get Started*, *Learn More*), or em dashes (`U+2014`).

---

## 2. Color Palette & Surface Philosophy

Credix uses **warm archival paper neutrals** in light mode and **deep charcoal-slate neutrals** in dark mode, paired with **2 core chromatic colors + 1 deliberate accent**:

1. **Core 1: Credix Institutional Green** (`#0E5A46` light / `#5AD4A8` text and `#157358` fill dark)
   - Grounds the product in Bangladeshi institutional trust, cooperative stability, and clear affirmative action (primary CTAs, active navigation markers, verified KYC states).
2. **Core 2: Ledger Navy** (`#182B40` light / `#9BBCE0` dark)
   - Signals custody, legal agreements, Shariah-structure labels (`Qard Hasan`, `Ujrah`, `Wakalah`, `Tabarru`, `Kafalah`), and secondary chart series.
3. **Accent (1): Burnished Brass** (`#8F4F0C` light / `#EAA94D` dark)
   - Used sparingly for Trust Ladder milestones and items requiring borrower/admin attention.

### Explicit Exclusions

- **No purple gradients** (no blue-to-purple, purple-to-pink, cyan-to-purple, or radial glowing orbs).
- **No neon or crypto-dark schemes** (dark mode uses muted `#0E1311` charcoal slate, never pure `#000000` with neon accents).
- **Matte surfaces only:** Backgrounds are flat solid tokens. Gradients are not used on page backdrops, cards, or buttons.
- **No color-only status:** Every semantic color (`success`, `warning`, `danger`, `info`) must always be paired with a text label and/or relevant icon.

### Default Theme & Mode Policy

- **Default:** Light Mode (`#F8F7F4` warm paper canvas) for daytime readability on mid-range mobile screens in bright retail environments and to convey ledger clarity.
- **Toggle:** A functional light/dark mode toggle is required in both the public header and app shell (`prefers-color-scheme` respected on first visit before explicit selection). Both modes must maintain identical layout integrity and verified WCAG AA contrast.

---

## 3. Light + Dark Design Tokens (WCAG AA Verified)

Every text pairing below has been verified at **>= 4.5:1** for normal text (most are 6:1 to 17:1), and every UI border/focus pairing at **>= 3.0:1** against adjacent surfaces.

### Light Mode Tokens (`:root` / `[data-theme="light"]`)

| Token | Hex / Value | Role & Contrast Verification |
| --- | --- | --- |
| `--bg-canvas` | `#F8F7F4` | Primary page background (warm ledger paper) |
| `--bg-surface` | `#FFFFFF` | Cards, ledger tables, modal dialogs |
| `--bg-subtle` | `#F0EEE9` | Secondary table headers, recessed summary strips |
| `--bg-inset` | `#E7E4DC` | Well backgrounds, input track fills |
| `--ink-primary` | `#161B18` | Primary headings, body copy, `৳` totals (`16.28:1` on canvas, `17.44:1` on white) |
| `--ink-secondary` | `#4E5852` | Field labels, secondary metadata, table subtitles (`6.90:1` on canvas, `7.39:1` on white) |
| `--ink-muted` | `#5B6660` | Captions, timestamps, helper text (`5.58:1` on canvas, `5.98:1` on white) |
| `--brand-primary` | `#0E5A46` | Primary button fill, active links, focus-accent text (`8.17:1` with `#FFFFFF`, `7.63:1` on canvas) |
| `--brand-hover` | `#0A4535` | Primary button hover fill (`10.96:1` with `#FFFFFF`) |
| `--brand-active` | `#08382B` | Primary button pressed fill |
| `--brand-on-primary` | `#FFFFFF` | Text/icon on `--brand-primary` (`8.17:1`) |
| `--brand-tint` | `#E7F2EE` | Active nav background, verified status pill fill |
| `--brand-ink` | `#0B4636` | Text on `--brand-tint` (`9.43:1`) |
| `--navy-primary` | `#182B40` | Institutional headings, custody/legal badges (`14.40:1` on white, `13.44:1` on canvas) |
| `--navy-tint` | `#EBF0F5` | Legal/Shariah structure callout background |
| `--navy-ink` | `#182B40` | Text on `--navy-tint` (`12.56:1`) |
| `--accent-primary` | `#8F4F0C` | Trust Ladder milestone indicator, attention border (`6.38:1` on white, `5.96:1` on canvas) |
| `--accent-tint` | `#FDF4E7` | Pending verification / Trust Ladder highlight background |
| `--accent-ink` | `#7A4208` | Text on `--accent-tint` (`7.38:1`) |
| `--status-success` | `#146C43` | On-time repayment, verified check (`6.45:1` on white, `6.02:1` on canvas) |
| `--status-success-tint` | `#EAF7F0` | Success badge/banner fill |
| `--status-success-ink` | `#115937` | Text on `--status-success-tint` (`7.60:1`) |
| `--status-warning` | `#8F4F0C` | Upcoming installment due, manual review pending (`6.38:1` on white) |
| `--status-warning-tint` | `#FEF5E7` | Warning badge/banner fill |
| `--status-warning-ink` | `#8F4F0C` | Text on `--status-warning-tint` (`5.90:1`) |
| `--status-danger` | `#B42318` | Overdue installment, validation error, destructive CTA (`6.57:1` on white, `6.14:1` on canvas) |
| `--status-danger-tint` | `#FEF0EE` | Error/overdue banner fill |
| `--status-danger-ink` | `#911B12` | Text on `--status-danger-tint` (`7.98:1`) |
| `--status-info` | `#1D4E89` | Disbursement scheduled, AI explanation note (`8.39:1` on white, `7.83:1` on canvas) |
| `--status-info-tint` | `#EEF4FB` | Informational banner fill |
| `--status-info-ink` | `#173E6E` | Text on `--status-info-tint` (`9.72:1`) |
| `--border-subtle` | `#E4E1D8` | Table row hairlines, section dividers |
| `--border-default` | `#CCC7BC` | Card outlines, secondary button borders |
| `--border-strong` | `#858E88` | Interactive input borders, checkboxes (`3.38:1` on white, `3.15:1` on canvas) |
| `--focus-ring` | `#0E5A46` | `2px` solid keyboard focus outline with `2px` offset (`7.63:1` on canvas) |
| `--shadow-sm` | `0 2px 6px rgba(22, 27, 24, 0.08)` | Dropdowns and popovers only |
| `--shadow-md` | `0 10px 28px rgba(22, 27, 24, 0.14)` | Modals and mobile drawers only |

### Dark Mode Tokens (`[data-theme="dark"]`)

| Token | Hex / Value | Role & Contrast Verification |
| --- | --- | --- |
| `--bg-canvas` | `#0E1311` | Primary dark page background (deep charcoal-slate) |
| `--bg-surface` | `#151B18` | Cards, ledger tables, modal dialogs |
| `--bg-subtle` | `#1D2521` | Secondary table headers, recessed summary strips |
| `--bg-inset` | `#242E29` | Input wells, progress track backgrounds |
| `--ink-primary` | `#EDF0ED` | Primary headings, body copy, `৳` totals (`16.33:1` on canvas, `15.22:1` on surface) |
| `--ink-secondary` | `#A8B3AC` | Field labels, secondary metadata (`8.67:1` on canvas, `8.08:1` on surface) |
| `--ink-muted` | `#8E9B94` | Captions, timestamps, helper text (`6.49:1` on canvas, `6.05:1` on surface) |
| `--brand-primary` | `#157358` | Primary button fill (`5.79:1` with `#FFFFFF`) |
| `--brand-hover` | `#115D47` | Primary button hover fill (`7.83:1` with `#FFFFFF`) |
| `--brand-active` | `#0E4D3B` | Primary button pressed fill |
| `--brand-on-primary` | `#FFFFFF` | Text/icon on `--brand-primary` (`5.79:1`) |
| `--brand-text` | `#5AD4A8` | Text links and brand highlights on dark surfaces (`9.50:1` on surface, `10.20:1` on canvas) |
| `--brand-tint` | `#132D24` | Active nav background, verified status pill fill |
| `--brand-ink` | `#A6E8CE` | Text on `--brand-tint` (`10.54:1`) |
| `--navy-primary` | `#9BBCE0` | Institutional text/icons on dark surfaces (`8.87:1` on surface) |
| `--navy-tint` | `#182636` | Legal/Shariah structure callout background |
| `--navy-ink` | `#C6D9EE` | Text on `--navy-tint` (`10.63:1`) |
| `--accent-primary` | `#EAA94D` | Trust Ladder milestone indicator (`8.55:1` on surface) |
| `--accent-tint` | `#2E2110` | Pending review / Trust Ladder highlight background |
| `--accent-ink` | `#F6C97D` | Text on `--accent-tint` (`10.12:1`) |
| `--status-success` | `#58D69B` | On-time repayment, verified check (`9.57:1` on surface) |
| `--status-success-tint` | `#132B20` | Success badge/banner fill |
| `--status-success-ink` | `#9CE8C4` | Text on `--status-success-tint` (`10.58:1`) |
| `--status-warning` | `#F2BA59` | Upcoming due date, manual review pending |
| `--status-warning-tint` | `#2C200F` | Warning badge/banner fill |
| `--status-warning-ink` | `#F2BA59` | Text on `--status-warning-tint` (`9.04:1`) |
| `--status-danger` | `#F97B72` | Overdue installment, validation error (`6.74:1` on surface) |
| `--status-danger-tint` | `#331716` | Error/overdue banner fill |
| `--status-danger-ink` | `#FBB1AC` | Text on `--status-danger-tint` (`9.40:1`) |
| `--status-info` | `#7EB5F2` | Disbursement scheduled, AI explanation note (`8.14:1` on surface) |
| `--status-info-tint` | `#16263A` | Informational banner fill |
| `--status-info-ink` | `#B5D6FA` | Text on `--status-info-tint` (`10.17:1`) |
| `--border-subtle` | `#232B27` | Table row hairlines, section dividers |
| `--border-default` | `#313B36` | Card outlines, secondary button borders |
| `--border-strong` | `#6E7A73` | Interactive input borders, checkboxes (`3.91:1` on surface, `4.19:1` on canvas) |
| `--focus-ring` | `#5AD4A8` | `2px` solid keyboard focus outline with `2px` offset (`10.20:1` on canvas) |
| `--shadow-sm` | `0 2px 8px rgba(0, 0, 0, 0.35)` | Dropdowns and popovers only |
| `--shadow-md` | `0 12px 32px rgba(0, 0, 0, 0.50)` | Modals and mobile drawers only |

---

## 4. Typography & Type Scale

### Font Families

- **Primary UI, Headings & Body (`--font-sans`):**
  `'IBM Plex Sans', 'Noto Sans Bengali', system-ui, -apple-system, sans-serif`
  - *Why this font:* `IBM Plex Sans` has open apertures and distinct numeral geometry (`1`, `4`, `7`, `0`) that stay crisp at `12px` to `14px` on budget Android screens common among Bangladeshi merchants, while `Noto Sans Bengali` ensures clean rendering of the Taka sign `৳` (`U+09F3`) and Bengali names/addresses without fallback jumps.
- **Financial Identifiers & Codes (`--font-mono`):**
  `'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace`
  - *Constraint:* Reserved strictly for loan IDs (`CRX-2026-0418`), receipt references, OTP inputs, and audit timestamps. Never used for page headings, hero titles, or marketing eyebrows.

### Fluid Type Scale

All font sizes use `rem` / `clamp()` so text scales smoothly with user zoom up to 200% and shifts cleanly from mobile (`360px`) to desktop (`1280px`).

| Token | Role | Size (`clamp` / `rem`) | Line Height | Weight | Tracking | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `--text-display` | Public hero headline only | `clamp(1.875rem, 1.4rem + 1.8vw, 2.75rem)` (`30px` to `44px`) | `1.15` | `600` | `-0.02em` | Max 1 per page (`h1`) |
| `--text-h1` | Dashboard page title | `clamp(1.5rem, 1.25rem + 0.9vw, 1.875rem)` (`24px` to `30px`) | `1.22` | `600` | `-0.015em` | Primary focal header |
| `--text-h2` | Section heading | `clamp(1.25rem, 1.12rem + 0.5vw, 1.5rem)` (`20px` to `24px`) | `1.28` | `600` | `-0.01em` | No uppercase wide tracking |
| `--text-h3` | Card / panel title | `1.125rem` (`18px`) | `1.35` | `600` | `0` | Clear hierarchy |
| `--text-body-lg` | Lead paragraph / loan summary | `1.0625rem` (`17px`) | `1.55` | `400` | `0` | Max `65ch` measure |
| `--text-body` | Default UI & body copy | `0.9375rem` (`15px`) | `1.55` | `400` | `0` | Minimum `14px` for long forms |
| `--text-sm` | Table cells, helper copy | `0.875rem` (`14px`) | `1.45` | `400` / `500` | `0` | Standard ledger row size |
| `--text-xs` | Timestamps, table headers, tags | `0.75rem` (`12px`) | `1.35` | `500` | `0.02em` | Never below `12px` |
| `--text-kpi-lg` | Primary balance / loan total | `clamp(1.625rem, 1.35rem + 1vw, 2.125rem)` (`26px` to `34px`) | `1.12` | `600` | `-0.015em` | Must apply `tabular-nums` |
| `--text-kpi-md` | Secondary metric / installment | `1.25rem` (`20px`) | `1.20` | `600` | `-0.01em` | Must apply `tabular-nums` |

### Numeric & Agreement Typography Rules

- All monetary amounts, percentages, dates, and installment counts **must** apply:
  ```css
  font-variant-numeric: tabular-nums lining-nums;
  ```
- Long legal agreements, Shariah disclosures, and risk explanations are capped at `max-width: 65ch` for comfortable reading.
- Sentence case is used for headings, navigation items, list items, and table column headers.

---

## 5. BDT (`৳`) Number Formatting Specification

Bangladeshi lenders and small-business owners read currency using the **South Asian (Lakh / Crore) grouping system** and the Taka symbol (`৳`, `U+09F3`). Consistent formatting prevents costly misreads between `৳10,000` and `৳1,00,000`.

### Core Rules

| Rule | Standard | Example (Correct) | Avoid |
| --- | --- | --- | --- |
| **Symbol & Placement** | Prefix directly with `৳` (`U+09F3`), no space | `৳20,000` | `৳ 20,000`, `20,000 Tk`, `BDT 20,000` |
| **Negative / Fee / Outflow** | Minus sign before `৳` (never after) | `-৳400.00` | `৳-400`, `(৳400)` in consumer UI |
| **Digit Grouping (3-2-2)** | First group of 3 digits, then groups of 2 (`en-BD` / `en-IN` grouping) | `৳1,00,000`, `৳12,50,000`, `৳1,00,00,000` | `৳100,000`, `৳1,250,000` |
| **Decimal Precision (Whole Taka)** | Omit `.00` on loan requests, marketplace cards, Trust Ladder limits, and round totals | `৳20,000`, `৳5,000`, `৳1,000` | `৳20,000.00` in browse cards |
| **Decimal Precision (Ledger / Paisa)** | Use 2 decimal places on calculated installments, 2% fee breakdowns, receipts, and settlement ledgers | `৳1,666.67`, `৳400.00`, `৳50,000.00` | Rounding silently without showing paisa on receipts |
| **Compact Notation (Charts Only)** | Use `L` (Lakh) and `Cr` (Crore) only on tight chart axes; never abbreviate amounts under `৳1,00,000` or in ledgers | `৳1.5L`, `৳2.4Cr` | `৳150K`, `৳20K` in tables |
| **ISO Code Usage** | Use `BDT` only in formal PDF/legal contract headers or CSV export column headers | `Amount (BDT)` header, `৳20,000` cell | Mixing `BDT` and `৳` inside the same table row |
| **Table Alignment** | Right-align all currency columns with `tabular-nums` | Right-aligned column edge | Left-aligned or centered currency columns |

### Input & Calculator Behavior

- Currency inputs render `৳` as a fixed, non-editable prefix inside the input frame (`aria-hidden="true"`, paired with `aria-label` including "in Taka (BDT)").
- Mobile numeric fields set `inputmode="numeric"` (or `inputmode="decimal"` where paisa entry is permitted).
- Display live formatted helper text beneath large contribution or loan inputs when `>= 1,00,000` (for example: `1 lakh 25 thousand Taka`) to prevent extra-zero entry mistakes.

---

## 6. Spacing, Breakpoints & Responsive Layout

### Spacing Scale (`4px` Base Unit)

| Token | Value | Primary Use |
| --- | --- | --- |
| `--space-1` | `4px` | Icon-to-label tight gap, badge vertical padding |
| `--space-2` | `8px` | Minimum gap between adjacent touch targets, stacked label-to-input gap |
| `--space-3` | `12px` | Compact table cell padding, inline control gaps |
| `--space-4` | `16px` | Standard mobile card padding, form row vertical gap |
| `--space-5` | `20px` | Tablet card padding, list item spacing |
| `--space-6` | `24px` | Desktop card padding, grid column gap |
| `--space-8` | `32px` | Sub-section separation inside dashboards |
| `--space-10` | `40px` | Mobile section vertical padding |
| `--space-12` | `48px` | Tablet section vertical padding |
| `--space-16` | `64px` | Desktop section vertical padding |
| `--space-20` | `80px` | Public landing section separation (desktop) |

### Breakpoints (3 Designed States)

Content reflows across **three distinct states** so tablet and small-laptop screens never inherit a stretched phone stack or a crammed desktop grid:

1. **Mobile (`< 640px`):**
   - Single-column layout (`16px` outer gutters).
   - Multi-column cards and KPI strips stack vertically or collapse into clean 2-line ledger pairs.
   - Tables transform into stacked key-value ledger cards (never horizontal page overflow).
   - Fixed bottom navigation (`56px` height + `env(safe-area-inset-bottom)`) for top-level signed-in destinations (`Overview`, `Loans`, `Ledger`, `Account`), with `padding-bottom: 84px` on `<main>` so no final button or list item is obscured.
   - Public header collapses secondary links into a labeled `Menu` button (`44px` min target) opening an accessible drawer (`Escape` closes and restores focus).
2. **Tablet / Small Laptop (`640px` to `1023px`):**
   - `24px` outer gutters; 2-column grid for loan cards and assessment splits.
   - Compact top bar (`60px`) or collapsible rail with explicit `aria-expanded` toggle.
   - Tables display priority columns (`Borrower / Purpose`, `Amount`, `Status`, `Action`) while secondary metadata moves to a clean sub-line.
3. **Desktop (`>= 1024px`, max content width `1200px`):**
   - Signed-in app shell: `240px` left navigation rail (grouped into `Workspace`, `Funding & Loans`, `Trust & Records`) + fluid workspace container (`max-width: 1120px`).
   - Public pages: `1200px` centered container with deliberate asymmetry (e.g., 7-column explanation + 5-column worked `৳20,000` ledger example).

### Touch Targets & Mobile Ergonomics

- Every clickable control (`button`, `a`, `select`, `summary`, checkbox/radio label) has a minimum hit area of `44px x 44px` (achieved via padding or explicit min-height/min-width).
- Adjacent interactive elements maintain at least `8px` spacing (`--space-2`).
- Focused inputs inside long KYC or loan application forms scroll cleanly into view above mobile keyboards with sufficient bottom clearance.

---

## 7. Border Radius Hierarchy

Radius communicates component role and prevents uniform pill-shaped UI:

| Token | Value | Components |
| --- | --- | --- |
| `--radius-none` | `0px` | Full-bleed table rows, horizontal section dividers |
| `--radius-xs` | `4px` | Status tags (`Verified`, `Due in 3 days`, `Overdue`), Trust Level tags, inline code IDs |
| `--radius-sm` | `6px` | Text inputs, selects, primary/secondary/danger buttons, dropdown items |
| `--radius-md` | `8px` | Cards, assessment breakdowns, disclosure banners, modal dialogs, sidebars |
| `--radius-lg` | `12px` | Document OCR preview frames, selfie liveness capture box |
| `--radius-full` | `9999px` | Trust Ladder circular step nodes, radio circles, single active-state indicator dot only |

---

## 8. Component Style & Domain Patterns

### Buttons & Actions

- **Primary Button:** Solid `--brand-primary`, `--brand-on-primary` text, `6px` radius, `min-height: 44px`, `padding: 0 18px`, `font-weight: 500`. Distinct `:hover` (`--brand-hover`), `:active` (`--brand-active`), and disabled (`opacity: 0.55`, `cursor: not-allowed`, never clickable).
- **Secondary Button:** `1px solid --border-default` on `--bg-surface`, `--ink-primary` text, `6px` radius. Hover shifts background to `--bg-subtle` and border to `--border-strong`.
- **Destructive / Cancellation Button:** `1px solid --status-danger` outline (or solid `--status-danger` for final confirmation in a modal) paired with explicit action text (`Cancel loan request`, `Revoke consent`).
- **CTA Copy:** Always action-specific (`Apply for a business loan`, `Commit ৳5,000`, `Confirm installment payment`, `Download receipt`). No decorative `→` or `↗` arrows on buttons.

### Cards & Ledger Tables

- **Cards:** Flat `--bg-surface` with `1px solid --border-default` and `8px` radius. No drop shadows on standard cards; hierarchy comes from typography, `1px` inner hairline dividers, and intentional spacing.
- **Variation by Content Hierarchy:** A borrower's active repayment card or a loan's AI capacity summary sits wider (`2/3` or full width) with structured audit rows, rather than forcing all dashboard items into equal bento tiles.
- **Ledger Tables:** Sticky subtle header (`--bg-subtle`), `12px` uppercase-free sentence-case column titles (`Date`, `Reference`, `Description`, `Amount`), `48px` minimum row height, `1px solid --border-subtle` dividers, and right-aligned `tabular-nums` amounts. Row actions are explicit text buttons (`View receipt`, `Review`) rather than hidden three-dot menus.

### Status Tags & AI Transparency Labels

- Compact `4px` radius (`--radius-xs`), `2px 8px` padding, `12px` medium-weight text, `1px solid` border or soft semantic tint. Never glowing, never pulsing, never `"AI Powered"` capsules.
- **AI Explainability Requirement (from `PRODUCT.md`):**
  - Never display an unexplained AI score alone. Every AI-assisted output (OCR extraction, repayment capacity summary, repayment risk notice, loan match) renders inside a structured panel showing:
    1. **Observed inputs** (e.g., consented monthly revenue, regular expenses, existing obligations).
    2. **Clear disclaimer tag** (`AI summary, human review available` or `Estimate, not a repayment guarantee`).
    3. **Correction / appeal control** (`Report inaccurate data` or `Request human review`).

### Domain-Specific Component Patterns

1. **Fractional Loan Funding Card (Lender Marketplace):**
   - Header: Business purpose + Loan ID (`CRX-2026-0418`) + KYC verification status.
   - Core metrics strip: Target amount (`৳20,000`), Term (`6 months`), Proposed installment (`৳3,333.33/mo`), Remaining to fund (`৳5,000`).
   - Progress bar: Crisp `6px` height track (`--bg-inset`), solid `--brand-primary` fill, text readout (`৳15,000 of ৳20,000 funded by 3 lenders`).
   - Optional Guarantor & Shariah tags: `Verified guarantor attached` / `Qard Hasan (0% interest)` where applicable.
   - Action row: Contribution amount selector (`৳1,000`, `৳2,500`, `৳5,000`, or custom) + `Commit funds` button.
2. **Trust Ladder Stepper (Levels 1 to 4):**
   - Horizontal 4-step rail on desktop, vertical timeline on mobile: `Level 1 (৳1,000)` -> `Level 2 (৳5,000)` -> `Level 3 (৳10,000)` -> `Level 4 (৳20,000)`.
   - Current level marked with Burnished Brass (`--accent-primary`) ring + text label. Includes permanent inline note: *"Past on-time repayments do not guarantee future repayment."*
3. **Conditional Shield Fund Callout:**
   - Uses `--navy-tint` background and `--navy-ink` text with a clean tabular breakdown (`Reserve balance`, `Eligible claim limit`, `Remaining reserve`) and explicit non-guarantee disclosure (`Subject to fund rules and available balance; the reserve can be depleted`).
4. **Fee & Agreement Breakdown (`2%` Platform Fee / `Ujrah`):**
   - Always separates Principal (`৳20,000.00`), Service Fee (`2%`, `৳400.00`), and Total Repayment / Disbursement Impact on separate aligned rows so nothing is obscured.
5. **Document OCR Verification Split:**
   - Left pane: Uploaded document preview with explicit dimensions/aspect ratio.
   - Right pane: Editable form fields populated by OCR with side-by-side status (`Matched`, `Needs check`) so the borrower verifies and corrects entries before authorized KYC submission.

### Mandatory UI States (Every Data View)

Every table, dashboard panel, and marketplace list implements all three non-happy-path states:

- **Empty State:** Explains *why* it is empty and offers one direct action (for example: *"You have not funded any loans yet. Browse verified business requests to commit your first ৳1,000."*). Never bare `"No data available"`.
- **Loading State:** Inline status text (`"Loading repayment schedule..."`) paired with layout-matched skeleton blocks (`--bg-subtle`) that reserve exact height to prevent layout shift (`CLS`).
- **Error State:** States what failed and provides a recovery action (`"Could not load lender ledger. Retry"`), keeping user-entered form data intact.

### Prototype & Evidence Honesty Rule

- While running in hackathon/prototype mode with simulated payments, mock KYC, or sample financial figures (`PRODUCT.md` §15), display a persistent, non-dismissible top notice (`--status-info-tint`) reading: *"Prototype environment: transactions, KYC checks, and balances shown here are simulated."*
- Never display fabricated customer counts, invented reviews, or unverified compliance seals.

---

## 9. Accessibility & Interaction Standards

- **Keyboard Operation:** All buttons, links, tabs, accordions, custom selectors, and theme toggles work via `Tab`, `Shift+Tab`, `Enter`, and `Space`. Modals and mobile drawers trap focus cleanly and close on `Escape`, returning focus to the triggering element.
- **Focus Indicator:** Visible `2px solid var(--focus-ring)` with `2px` offset on `:focus-visible`. `outline: none` without a replacement is forbidden.
- **Native Semantics:** Actions use `<button type="button">` (or `submit`); navigation uses `<a href="...">`. Icon-only controls (close buttons, theme toggle, drawer toggle) include explicit `aria-label` and mark inner SVG icons `aria-hidden="true"`.
- **Cursor Affordances:** Enabled interactive controls use `cursor: pointer`; disabled controls use `cursor: not-allowed`.
- **Form Labels:** Every input has a visible `<label for="...">` above the field. Validation errors appear directly below the input in `--status-danger` with an icon and `aria-describedby` linkage.
- **Icons:** Use a restrained, consistent stroke set (`1.5px` stroke weight, crisp geometric terminals) strictly where an icon speeds recognition (status checks, receipts, lock/custody notices, calendar due dates). Omit icons on generic marketing bullets and never use sparkle, robot, or rocket glyphs.

---

## 10. Design Decisions & Rationale Log

| Decision | One-Line Rationale |
| --- | --- |
| **Warm paper (`#F8F7F4`) + Institutional Green (`#0E5A46`) + Ledger Navy (`#182B40`)** | Anchors Credix in physical Bangladeshi bank passbooks and institutional trust while avoiding generic AI purple gradients and crypto neon. |
| **Burnished Brass (`#8F4F0C`) as single accent** | Provides one restrained warm focal accent for Trust Ladder milestones and pending human review states without competing with primary green actions. |
| **`IBM Plex Sans` + `Noto Sans Bengali` + `IBM Plex Mono` (IDs only)** | Ensures crisp tabular numerals and sharp small-text legibility on budget Android screens while rendering `৳` and Bengali names reliably. |
| **South Asian 3-2-2 `৳` formatting with `tabular-nums`** | Matches how Bangladeshi borrowers and lenders read lakh and crore amounts while keeping ledger columns vertically aligned. |
| **Restrained radius (`4px` to `8px`) and flat `1px` borders** | Separates inputs, tags, cards, and modals clearly by role instead of flattening hierarchy with uniform pill shapes and floating shadows. |
| **Light default with full Light + Dark tokens** | Prioritizes daylight legibility for retail borrowers while giving evening lenders a calm, WCAG-AA-verified dark workspace. |
| **Three responsive states + `44px` touch targets** | Prevents cramped intermediate tablet layouts and ensures thumb-accurate tapping and zero horizontal scroll on narrow mobile viewports. |
| **Explainable AI panels + non-guarantee disclosures** | Enforces `PRODUCT.md` principles so AI assessments, Shield Fund reserves, and repayment estimates remain transparent and contestable. |
