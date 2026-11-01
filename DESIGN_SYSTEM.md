# Athar design system

Athar is an Arabic-first learning platform. Its visual identity should feel
calm, welcoming, and trustworthy: clear Arabic typography, generous breathing
room, soft surfaces, and a restrained teal accent. Keep the experience
content-led; decorative details should support the content, not compete with it.

## Principles

- **Arabic first:** preserve RTL layout and use Tajawal. Set `dir="ltr"` only
  for inherently left-to-right values such as email addresses.
- **One brand:** use the same teal accent across public, authentication, and
  dashboard screens. Use status colors only to communicate status.
- **Quiet hierarchy:** use ink for headings, body for supporting copy, and
  muted text for secondary metadata. Reserve bold weights for headings and
  important actions.
- **Consistent surfaces:** use white cards against a light canvas, subtle
  borders, and restrained shadows. Prefer spacing and alignment over extra
  decoration.
- **Accessible by default:** retain visible keyboard focus, readable contrast,
  descriptive labels, and respect reduced-motion preferences.

## Tokens

Tokens are defined in `src/app/globals.css`. Tailwind utilities are available
for the semantic palette (for example, `bg-brand`, `text-ink`, and
`border-line`); CSS can use the underlying `--athar-*` custom properties.

| Token | Value | Use |
| --- | --- | --- |
| `brand` | `#007c9e` | Primary actions and key emphasis |
| `brand-hover` | `#006b87` | Hover state for primary actions |
| `brand-strong` | `#00566d` | High-contrast brand text and accents |
| `brand-subtle` | `#d4eef3` | Selected states, quiet callouts, and highlights |
| `brand-border` | `#b8e4ec` | Borders on brand-tinted surfaces |
| `brand-surface` | `#e6f3f7` | Alternate section and auth backgrounds |
| `canvas` | `#eef2f6` | Application/page background |
| `surface` | `#ffffff` | Cards, forms, and raised content |
| `ink` | `#0f172a` | Headings and primary content |
| `body` | `#475569` | Body copy and secondary controls |
| `muted` | `#64748b` | Metadata and placeholder content |
| `line` | `#cbd5e1` | Neutral dividers and borders |
| `danger`, `success`, `warning`, `info` | semantic | Feedback and status only |

Use Tailwind's default spacing scale. Prefer `rounded-lg` for inputs and compact
controls, `rounded-xl` for buttons and small cards, and `rounded-2xl` for
prominent cards. Use `shadow-card` for ordinary cards and `shadow-raised` for
important overlays. Avoid adding new one-off hex values, spacing scales,
shadows, or radii.

## Typography and layout

- The application root provides `lang="ar"`, `dir="rtl"`, and Tajawal; inherit
  them instead of redefining them per page.
- Use `text-2xl` or `text-3xl` with a bold weight for page titles. Use
  `text-base`/`text-lg` for reading copy and `text-sm` for labels and supporting
  content. Keep long Arabic paragraphs comfortably spaced (`leading-relaxed`
  or `leading-loose`).
- Reuse the existing `SectionContainer` for public page sections and its
  centered content width. On dashboards, keep page content responsive with
  Tailwind grid breakpoints and allow tables to scroll horizontally.
- Use the existing Islamic pattern as a low-contrast decorative accent. Do not
  put patterned backgrounds behind dense text or data.

## Components and interaction

- Reuse `src/components/ui/button`, `input`, and `alert` for form actions,
  fields, and feedback. Use the button variants `primary`, `secondary`, `ghost`,
  and `danger`; choose the smallest size that remains comfortable to tap.
- Keep inputs labeled and show validation adjacent to the field. Use alerts for
  form-level success, warning, error, or informational feedback.
- Interactive elements need clear hover, focus-visible, disabled, and loading
  states. Do not communicate status by color alone.
- Keep transitions short and subtle. Global reduced-motion preferences are
  respected; avoid adding animation without a clear functional purpose.
  Reusable motion variants (`fadeUp`, `staggerContainer`, `staggerItem`,
  `cardHover`) live in `src/lib/motion/variants.ts`. The `motion` library
  (formerly framer-motion) provides entrance, hover, and stagger animations;
  import from `"motion/react"` in client components.

## Example

```tsx
<section className="rounded-2xl border border-line bg-surface p-6 shadow-card">
  <h2 className="text-xl font-bold text-ink">عنوان القسم</h2>
  <p className="mt-2 text-sm leading-relaxed text-body">وصف موجز للقسم.</p>
  <Button className="mt-4" variant="primary" size="md">
    الإجراء الأساسي
  </Button>
</section>
```

When a new pattern is needed, first check whether the shared UI components and
tokens can express it. Extend the shared system instead of introducing a
page-specific color or component style.

The `--color-athar-*` properties remain as compatibility aliases for existing
screens; use the semantic Tailwind utilities or `--athar-*` properties in new
work.
