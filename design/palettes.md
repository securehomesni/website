# Colour palettes

## Current: navy and emerald (from November 2026)

| Token | Hex | Use |
| --- | --- | --- |
| navy | #142638 | Header, hero, footer, headings |
| navy-deep | #0C1825 | Footer base strip |
| emerald | #16835D | Brand accent, button fills |
| emerald-ink | #126E4B | Links and small green text (passes 4.5:1) |
| emerald-soft | #6FD9AA | Green text and icons on navy |
| paper | #F5F6F2 | Page background |
| white | #FFFFFF | Cards and panels |
| mint | #E6F3EC | Quiet section backgrounds |
| ink | #263238 | Body text (charcoal) |
| muted | #4F5B62 | Secondary text |
| line / line-strong | #DDE0DA / #7A858C | Dividers / form borders |

## Previous: navy and teal (until November 2026)

Saved in full on the `palette-navy-teal` branch.

| Token | Hex |
| --- | --- |
| navy | #142D4E |
| navy-deep | #0D1F37 |
| teal (now emerald) | #168C86 |
| teal-ink (now emerald-ink) | #0E6B66 |
| teal-soft (now emerald-soft) | #7FD6CF |
| paper | #F8F7F3 |
| mint | #E8F7F0 |
| ink | #29343D |
| muted | #4E5963 |
| line / line-strong | #DCDFD8 / #7D8790 |

On navy, the old primary button was pale teal (`teal-soft`) with navy text.

### How to go back

- **Everything:** in GitHub, compare `main` with the `palette-navy-teal` branch, or ask a developer to restore the files listed in the commit "Switch to the navy and emerald palette".
- **Colours only:** put the old values back in the `@theme` block of `src/styles/global.css` (the token names changed from teal to emerald, so search for `emerald`), then re-export the illustrations in `design/`.
