# hooman-codes.ca: variation 2 (bigger changes)

Same content, project text, links and both views (#graphics and #list).
"Live" values are estimates from screenshots, since the site's CSS and JS
files couldn't be read from here. Variation 1 is unchanged in /website-variation/.

| Area | Live site | Variation 1 | Variation 2 |
|---|---|---|---|
| Colour scheme | near-black starfield, name glow cycles red / mint / white | bluer black, steady teal accent, glass panels | warm charcoal `#131115`, flat surfaces (no glass, no glow), one coral accent `#ff6b57`, warm off-white text `#f3ede4` |
| Fonts | Space Grotesk + Space Mono | Space Grotesk + JetBrains Mono | Archivo wide 800 for headings, IBM Plex Sans for text, IBM Plex Mono for labels and tags |
| Header | photo + glowing name floating at top left | frosted glass bar | fixed top nav bar: "HV" coral badge, name and title, tabs Graph / List / GitHub and a coral "Resume ▾" menu (Dev and Data) |
| Bottom buttons | View as list, GitHub, Dev Resume, Data Resume in a bottom row; "View as 3D" floats over text on phones | glass pills; "View as 3D" moved bottom right | removed: all moved into the top nav, so nothing covers the content on phones |
| Graph background | starfield | twinkling starfield | subtle dot grid, no stars |
| Graph layout | left-to-right pipeline: Hooman → Skills → projects → Contact | same, top-to-bottom on phones | radial: Hooman in the centre, projects on a slowly turning ring, Skills and Contact inside the ring; curved edges that turn coral when a node is hovered or picked |
| Graph headline | small hint text | same | large "Software & data." headline at top left with the hint under it |
| Node details | opens the project | glass card at the bottom | side drawer on the right on desktop, bottom sheet on phones, with the project's stack tags and links |
| List view top | "Hi, I'm Hooman" inside a narrow left panel | same, centred glass panel | full-width hero: big "Hi, I'm Hooman." with Hooman in coral, intro line, then a strip of 4 stat tiles from your own project text (10 projects, 74 Jest tests, 15/15 eval questions, 50,000 rows in 3.1 s) |
| List layout | one narrow column, right side of desktop empty | one centred column | two columns on desktop: sticky sidebar (skills, currently, education, more, contact) on the left, projects on the right; one column under 900px |
| Skills | two long sentences | same | tag chips for each tool, Software and Data groups; the "Projects include…" line kept |
| Projects | one card per row, white 2px border | soft borders, green left bar | 2-column grid of flat cards (12px corners, no border), status dot at top right, stack tags under the text, links as flat buttons; hover raises the card and lightens it |
| Project filter | none | none | new filter chips: All, Web, Data & AI, Systems, Mobile |
| Links | red outlined buttons, green inline links | teal pills | flat dark buttons with a coral border on hover; Dev Resume is a solid coral button |

## Notes
- The stack tags and filter groups on each project are my picks from your
  own descriptions; change them in the `P` array if you'd group them differently.
- The preview draws the graph in 2D canvas and uses "HV" in place of your photo.
  On your real site you can keep your 3D graph and photo and take the nav, list
  layout, fonts, colours and card styles from here.
- The resume links use the same relative PDF paths as your site, so they only
  work on your domain.

## Update, Dec 22: hover colours on project cards
Each project card now lights up in its own colour on hover (and when a link
inside it has keyboard focus), picked by its first category:

| Category | Hover colour |
|---|---|
| Web | coral `#ff6b57` |
| Data & AI | mint `#6ee7b7` |
| Systems | sky `#7cc4f2` |
| Mobile | lilac `#c4a1ff` |

On hover the card lifts 3px, gets a thin top line and border in that colour, a soft
coloured glow and a faint tint, the title turns that colour, and the stack tags take
a light tint. A link button hovered inside the card fills with the colour. The filter
chips show a dot in each category's colour, so the two match.
CSS: each card gets `style="--hc: <colour>"`, and the hover rules use `var(--hc)`
with `color-mix()` for the tints (works in current Chrome, Edge, Firefox and Safari 16.2+).
The previous version is kept as index_prev.html.

## Update, Dec 22: graph back to the original layout
The radial ring felt too condensed, so the graph now uses the live site's
left-to-right pipeline: Hooman on the far left, Skills next to it, the ten
projects in the same staggered columns and order as the live site, and
Contact on the far right. It spreads across the whole screen below the
headline, with small coloured particles moving along the lines like the
original. Variation 2's colours, dot grid, coral highlight on hover and the
side drawer stay. The version before this change is kept as index_prev2.html.

## Fix, Dec 22: graph not showing
Cause: a `<canvas>` doesn't stretch to fill a fixed box the way a `<div>` does,
so the graph canvas stayed at the browser's default 300 x 150 px. The radial
graph was squeezed into that small box (which is why it looked condensed), and
the spread-out graph was drawn below the bottom of it, so nothing showed.
Fix: the canvas now gets an explicit width and height (CSS `width:100%` plus the
script sets `style.width/height` from the window size on load and on resize).
The version before the fix is kept as index_prev3.html.

## Update, Dec 22: your photo in the corner
The coral "HV" badge in the top bar is replaced by your photo (hooman.gif, the
animated one you sent, 160 x 160) in a 44px circle with a thin coral ring and a
dark gap. If the photo can't load, the coral "HV" circle shows instead.
CSS: `.avatar` is a round box with `overflow:hidden`; the `<img>` inside uses
`object-fit:cover`. Keep hooman.gif next to index.html. Backup: index_prev4.html.

## Update, Dec 24: bigger colour-changing name, green in place of coral
- Removed the large "Software & data." headline on the graph view; only the small
  hint line "Tap a node to explore, or switch to list view." stays.
- "Hooman Vahdat" in the top bar: 18px → 22–30px (scales with the screen; 20px on
  phones, where it can wrap onto two lines). Its colour slowly cycles red `#f87171`
  → green `#4ade80` → white every 9 seconds with a matching soft glow, like the live
  site (it stays white if the device asks for reduced motion). Top bar 68px → 80px.
- Photo circle kept, 44px → 52px (44px on phones), ring now green.
- White kept: text colour `#f3ede4` (warm) → pure white `#ffffff`, and the beige body
  text greys → neutral greys, so nothing reads brownish.
- Coral/orange `#ff6b57` replaced everywhere: the accent (hero "Hooman", stat numbers,
  bullet dots, Resume button, Dev Resume button, link hover borders, graph hover lines)
  is now green `#4ade80`; the Contact node and the Web card hover colour are now red
  `#f87171`.
Backup of the version before this: index_prev5.html.

## Update, Dec 24: starfield background
Your starx.gif (animated star tile, 169 x 159) is now tiled behind both the graph
and the list (`body{background:#131115 url("starx.gif") repeat}`). The graph's dot
grid is gone, and the list page's top band is now see-through, so the stars show
behind it. Cards, the top bar and the legend keep their solid backgrounds so text
stays easy to read. Keep starx.gif next to index.html. Backup: index_prev6.html.

## Update, Dec 24: shorter lines and gentle movement in the graph
- The graph now sits in a compact box centred on the screen (at most 820px wide and
  420px tall on a computer) instead of stretching edge to edge, so the lines between
  circles are about 30% shorter. Same order and columns as before.
- Each circle now floats gently on its own slow loop, up to about 6px (4px on phones),
  instead of 2.5px, and the lines follow. It stays still if the device asks for
  reduced motion. Backup: index_prev7.html.
