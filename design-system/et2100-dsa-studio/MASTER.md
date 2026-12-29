# Design System Master — ET2100 DSA Studio

Generated from `ui-ux-pro-max` datasets (`colors.csv` #17/#30/#43/#81, `typography.csv` #9/#21, `styles.csv` #1/#8/#16/#19, `ui-reasoning.csv` #30/#81/#103).

## Visual Direction
- **Style:** Minimalism & Swiss Technical Studio + Soft UI Evolution + Subtle Micro-interactions.
- **Iconography:** Unified 20×20 outline SVG icon set (`stroke-width: 1.75`, `round` caps/joins). Zero structural emojis (`no-emoji-icons`). Decorative icons carry `aria-hidden="true"`.
- **Typography:**
  - UI & Vietnamese Prose: `Inter` Variable Font (`ital,wght@0,400..800;1,400..700` — full Vietnamese, Greek & true italics), base `15px`, line-height `1.62`, reading measure `max-width: 74ch`.
  - Code, Indices, Matrices & Keycaps: `Roboto Mono` Variable Font (`ital,wght@0,400..700;1,400..700` — full Vietnamese & C code clarity), `font-variant-numeric: tabular-nums`.
  - Headings: `text-wrap: balance`, tight negative tracking (`-0.02em`).

## Semantic Color Tokens (WCAG AA/AAA Verified)
| Token | Light Mode | Dark Mode | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#F6F7FB` | `#090D16` | App canvas |
| `--surface` | `#FFFFFF` | `#111827` | Primary elevated cards |
| `--surface-2` | `#F1F5F9` | `#1A2336` | Recessed containers / inputs |
| `--text` | `#0F172A` | `#F1F5F9` | Primary headings & body (≥15:1) |
| `--text-muted` | `#334155` | `#CBD5E1` | Secondary reading prose (≥10:1) |
| `--text-soft` | `#475569` | `#94A3B8` | Metadata & captions (≥6:1) |
| `--primary` | `#4338CA` | `#818CF8` | Brand accent / links / active nav |
| `--primary-solid` | `#4338CA` | `#4F46E5` | Primary CTA button fill (`#FFFFFF` text) |
| `--teal` | `#0F766E` | `#2DD4BF` | Mastery / C Solution / Secondary accent |
| `--teal-solid` | `#0F766E` | `#0D9488` | Teal CTA button fill (`#FFFFFF` text) |
| `--success` | `#15803D` | `#4ADE80` | Correct answer / mastered status |
| `--warn` | `#B45309` | `#FBBF24` | Exam traps / bookmarks / partial mastery |
| `--danger` | `#B91C1C` | `#F87171` | Wrong answer / destructive reset |

## Accessibility & Motion Standards
- Visible `:focus-visible` ring (`2.5px solid var(--ring)`, `outline-offset: 2px`) on every control.
- Skip-to-content link for keyboard navigation.
- Color is never the sole state indicator (paired with crisp SVG icons and text labels).
- Shared motion timing tokens (`--ease-out`, `--dur-fast: 140ms`, `--dur-base: 220ms`), fully suppressed under `@media (prefers-reduced-motion: reduce)`.
- Diagram `.svg-box` retains a crisp light paper surface in both themes so diagram ink never loses legibility.
