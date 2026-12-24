# Craftora Visual Design System

> **Direction:** Contemporary sunlit studio meets living heritage — warm linen surfaces, earthy natural-dye accents, expressive yet approachable typography, and generous breathing room. Designed to feel **inviting and tactile**, never stiff or catalog-like.

Live interactive showcase: visit **`/design-system`** inside the running app (linked in the footer).

---

## 1. Color Palette & Contrast

### Surfaces
| Token | Hex | Role |
| :--- | :--- | :--- |
| `parchment` | `#FAF5EE` | Main app canvas with subtle cotton-paper grain |
| `cream` | `#FFFDF9` | Elevated cards, inputs, and tab bars |
| `sand` | `#F3ECE1` | Secondary containers, active tabs, and footer wash |
| `clay` | `#EBDCCB` | Warm hover fill for soft buttons |
| `stone` | `#E4D8C8` | Default hairline borders |
| `stone-strong` | `#D0BFA9` | Input & interactive outline borders |

### Accessible Ink Scale
| Token | Hex | Contrast on Parchment | Role |
| :--- | :--- | :--- | :--- |
| `ink` | `#211B16` | ~15:1 (AAA) | Headings & primary labels |
| `sepia` | `#574D43` | ~7.3:1 (AAA) | Body copy & navigation |
| `taupe` | `#6E6256` | ~5.5:1 (AA) | Metadata, helpers & placeholders |

### Heritage Accents
| Token | Hex | Soft Tint | Role |
| :--- | :--- | :--- | :--- |
| `terracotta` | `#C15435` | `#F7E8E1` | Primary brand spark & main CTAs |
| `terracotta-dark` | `#9B3F25` | — | Hover states, eyebrows & error text |
| `indigo` | `#2C4468` | `#E8EEF5` | Secondary actions, learning & shelves |
| `sage` | `#3E6146` | `#E7F0E8` | Beginner indicators & completed states |
| `ochre` | `#B97E26` | `#F8F0E0` | Warm highlights & intermediate tags |

---

## 2. Typography

- **Display / Headings:** `Fraunces` (optical serif, soft warm character, `-0.02em` tracking)
- **Body / UI / Forms:** `Plus Jakarta Sans` (clear, open humanist sans, `1.6` line-height)

| Class / Component | Usage |
| :--- | :--- |
| `.craft-eyebrow` | `11px` uppercase tracked label above sections & cards |
| `.craft-h1` / `<Heading as="h1">` | `30px` → `48px` hero and page titles |
| `.craft-h2` / `<Heading as="h2">` | `24px` → `30px` section titles |
| `.craft-h3` / `<Heading as="h3">` | `20px` card titles & sub-sections |
| `.craft-lead` | `16px` → `18px` inviting intro copy |
| `.craft-body` | `14px` relaxed body copy |

---

## 3. Spacing, Radii & Elevation

- **Generous padding:** `p-5` / `p-6` on standard cards, `p-7` / `p-11` on hero panels, `space-y-8` to `space-y-16` between page sections.
- **Warm rounded radii:**
  - Controls (buttons & inputs): `--radius-control` (`14px`)
  - Cards: `--radius-card` (`20px`)
  - Featured panels: `--radius-panel` (`28px`)
  - Navigation pills, tabs, badges & chips: `9999px` (full pill)
- **Warm shadows:** Subtle espresso-and-terracotta tinted shadows (`--shadow-warm-xs`, `--shadow-warm-sm`, `--shadow-warm-md`) instead of cool slate greys.

---

## 4. Reusable Styles & Components

All utility classes live in [`src/index.css`](../src/index.css) and wrap cleanly in React primitives inside `src/components/ui/`:

- **Buttons ([`Button.tsx`](../src/components/ui/Button.tsx)):** `primary`, `secondary` (indigo), `soft` (terracotta wash), `outline`, `ghost`; sizes `sm`, `md`, `lg`. Classes: `.craft-btn`, `.craft-btn-*`.
- **Cards ([`Card.tsx`](../src/components/ui/Card.tsx)):** `default`, `interactive` (gentle hover lift), `soft` (sand tint), `featured` (hero container), plus `CardBody` & `CardFooter`. Classes: `.craft-card*`.
- **Headings ([`Heading.tsx`](../src/components/ui/Heading.tsx)):** Consistent `h1`–`h3` with optional `eyebrow` and `lead`.
- **Forms ([`FormField.tsx`](../src/components/ui/FormField.tsx), [`SearchInput.tsx`](../src/components/ui/SearchInput.tsx)):** `FormField`, `Input`, `Select`, `Textarea` with clear labels, helper text, error styling, and warm terracotta focus rings. Classes: `.craft-label`, `.craft-input`, `.craft-select`, `.craft-textarea`, `.craft-helper`, `.craft-field-error`.
- **Navigation ([`Navbar.tsx`](../src/components/layout/Navbar.tsx)):** Pill header navigation (`.craft-nav-pill`, `.craft-nav-pill-active`), segmented tabs (`.craft-tab-bar`, `.craft-tab`, `.craft-tab-active`), filter chips (`.craft-chip`, `.craft-chip-active`, `.craft-chip-indigo-active`), and sticky mobile bottom tabs.
