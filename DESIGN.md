# Design System — Lester Developer Portfolio

## Palette & Surfaces

| Token | Value | Role |
| :--- | :--- | :--- |
| `--color-stage` | `#000000` | Primary page background (matches `hero.mp4` black background) |
| `--color-raised` | `#121212` | Elevated surfaces, cards, and modal sheet |
| `--color-line` | `#1f1f1f` | Hairline borders and grid dividers |
| `--color-line-strong` | `#3b3b3b` | Hover borders and interactive highlights |
| `--color-ink` | `#f2f2f2` | Primary display and body text |
| `--color-ink-soft` | `#b8b8b8` | Secondary copy and labels |
| `--color-ink-mute` | `#8f8f8f` | Metadata, years, and subtle captions |
| `--color-signal` | `#4ade80` | Availability indicator dot and outcome metrics |

## Typography

- **Sans / Display:** `Geist Variable` (`@fontsource-variable/geist`), tight negative tracking (`-0.035em` to `-0.04em`) on display headings.
- **Mono:** `Geist Mono Variable` (`@fontsource-variable/geist-mono`) for years, stack chips, and metadata.

## Motion Grammar

- **Hero Avatar Appear:** `opacity: 0 → 1`, `y: 80 → 0`, `scale: 1.2 → 1`, `perspective: 1200`, `duration: 0.85s`, `ease: [0.25, 0.46, 0.45, 0.94]`.
- **Selected Work Reel:** Infinite CSS marquee (`48s linear`) that pauses on hover, focus-within, or user toggle. Hovered/focused cards lift `-20px`, scale `1.025`, and transition radius `10px → 18px` over `680ms` (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Reduced Motion:** Global `<MotionConfig reducedMotion="user">` + `@media (prefers-reduced-motion: reduce)` stops the marquee and falls back to horizontal scroll.
