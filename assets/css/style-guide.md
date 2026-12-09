# AgIL Style Guide — Swiss + Photocut + Naive

File: `assets/css/agil-swiss.css` (single stylesheet; legacy `main.css` / `agil-modern.css` removed).

## Principles
- **Swiss**: 12-column grid, flush-left, huge grotesque type (Inter, tight tracking), thick 3px rules, numbered sections (`01 / About`), mono labels (Space Mono).
- **Photocut**: photos are paper cut-outs — white torn edge, hard offset shadow, slight rotation, tape. Use `.cut > .cut__paper > img` (+ `.cut--tape`, `.cut--b/.cut--c` for other edge shapes).
- **Naive**: hand-drawn feel — wobbly radius (`--wob`), Patrick Hand stickers (`.sticker`), squiggle underline (`.squiggle`), flat pastel blocks, spinning doodle star.

## Tokens (`:root`, dark overrides in `[data-theme="dark"]`) — pastel palette
| Token | Light | Use |
|---|---|---|
| `--agil-bg` | `#F4EFE4` | paper |
| `--agil-text` | `#121212` | ink, borders, hard shadows |
| `--agil-primary` | `#F8B4CB` | pink: buttons, fills |
| `--agil-accent` | `#C93F72` | deeper pink, small text only (contrast) |
| `--agil-secondary` | `#FFE08A` | butter: stickers, active nav, tape |
| `--agil-mint` / `--agil-sky` | `#BDE7D0` / `#B5D6F4` | pastel blocks |
| `--agil-lav` / `--agil-peach` | `#D3C7F3` / `#FFCDB0` | lavender: hero "IL", ticker; peach spare |

## Components
`.btn` (+`--ghost --ink --sm`) · `.sticker` (+`--coral --mint --sky`) · `.sec-head` · `.page-head` · `.pub-card` · `.person-card` · `.ds-row` · `.gallery-item` · `.ticker`

## Content stays in data
Photos for the Pics page: `_data/gallery.yml`. News / publications / datasets / partners: `_data/*.yml`. People: `_people/*.md`.
