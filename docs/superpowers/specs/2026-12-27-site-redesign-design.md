# Site redesign: the room in the picture book

Date: 2026-12-27. Branch: `redesign-2026-12`. Status: design finished, nothing in `src/` changed yet.

**Source of truth**, in this order: `design/v2/landing.html`, `design/v2/page.html` and `design/v2/og.html` for how it looks and behaves; this file for what the prototypes cannot show; `design/v2/copy.{en,uk,pl}.json` and `design/v2/policies.{en,uk,pl}.json` for every word. When this file and a prototype disagree on a value, the prototype wins. Reference screenshots are in `design/v2/shots/`.

Open the prototypes through any static server (`python3 -m http.server` in `design/v2`). `?theme=dark` and `?theme=light` force a theme. `page.html` holds six pages; `#privacy`, `#terms`, `#refund`, `#contact`, `#changelog` and `#success` pick one.

## 1. Concept

The first screen is one drawn living room, like a page of a seek-and-find picture book. The room holds an object for everything Miia does: a gramophone (songs), a parrot (voice), a television (clips), a picture above the fridge (pictures), a sticker and a chart on the fridge door, a thick book (documents) and a dog with a collar (pointing things out on a photo). Under the picture the visitor picks a question, "Where is… the song?", and the thing is circled in red, exactly as the bot circles things on photos people send it. The page demonstrates a real feature instead of describing one.

Four rules follow from that. Keep them when anything is added later.

1. **Red means "here it is".** It appears only as the pen ring and as the focus outline. No red text, badges, buttons or illustrations.
2. **The page asks questions the way people do.** "Where do I start?" ends the page with a ringed button; "Where are my credits?" ends a payment with a ringed jar.
3. **Everything drawn belongs to the room.** Text pages carry one object out of it: Privacy the keys, Terms the thick book, Refunds the jar, Contact the dog, Changelog the parrot.
4. **Scale tells the truth.** Credit jars have volumes proportional to the credits, film strips have one frame per clip, and a yellow sweet is always a credit.

The dark theme is the same room at night with the lamp on. The theme button is a lamp, and the switch is instant.

Not used, on purpose: glows, glass cards, gradient text, a phone mockup, small uppercase labels above headings, numbered section labels, testimonials, counters, model names with versions.

## 2. Logo

Revised 2026-12-28 for the second time. The owner withdrew the dog: Miia is a she and carries a girl's name, so no animal can be her face. The mark is an M. Three rules hold for every later change to it: it must not resemble genitalia in any size, rotation or blur; it never shows a creature, a child or a face; "she" comes from warmth, not from bows, eyelashes or pink.

Fourteen directions are compared in `design/v2/brand/logo-explorations.html` (screenshot `shots/logo-explorations.jpg`), each at several sizes from 16 px up and as a one-colour silhouette at 100, 40 and 16 px: upright, upside down, on its side and blurred. The six Ms side by side are in `shots/logo-m-candidates.png`.

The "Reads as body parts" column is the worst score from 0 (nothing) to 3 (obvious) that a reader gave who saw only the black shapes, with no names and no hint which one was preferred. The readers were AI agents, not people.

| | Direction | Reads as body parts | Verdict |
| --- | --- | --- | --- |
| **M1** | **The paper M: two yellow and two white strips of cut paper** | 0 | **Chosen** |
| M2 | Written with a broad pen | 0 | Rejected: another hand beside the sturdy letters of the name; at 16 px an N or a squiggle |
| M3 | Four papers in four colours | 0 | Rejected: the bank Monzo has an M of four coloured strips; the coral is too close to the red of the ring |
| M4 | Two speech bubbles lean on each other (E taken further) | 0 | Rejected: sober, "a bank or a consultancy"; its white disc vanishes on white |
| M5 | The two i's of the name join hands | 1, upside down | Rejected: reads "iVi" as easily as M; four dots in a row next to the name |
| M6 | The fridge magnet | 1, upright | Rejected: at 40 px a plain blue M; a toy for children |
| A | "Mi" over five thicker bars | 1 | Rejected: rounded upright bars, the tallest in the middle |
| B | Five bars make the M | not scored | Rejected: the same family as A |
| C | The name inside the red ring | not scored | Rejected: at 16 px an ellipse inside an ellipse; it spends the ring on decoration |
| D | The face in the M | 2 | Rejected: in one colour, two circles over a triangle between two bars |
| E | The M that talks, on yellow | 0 | Rejected: looks like the letter Telegram gives accounts without a picture; a dark M on yellow is also Miro's |
| F | The open picture book | 1, blurred | Rejected: two lobes with a line between them |
| G | The parrot, close up | 2, turned over | Rejected: the neck becomes a column with a round top |
| H | The dog from the room | 0 upright and blurred, 1 turned | Rejected by the owner: no creature can be her face. He stays in the room as one of the things to find |

**Chosen: M1.** Four strips of paper from two sheets. The yellow ones rise like a question, the white ones come down like an answer, and the last one ends in the small tail of the wordmark's "a", because the talk goes on. The strips are cut like the letters of the wordmark: flared ends, nearly level cuts, a slight tilt. Two sheets that overlap and a tail are what a typed letter on a coloured disc does not have; asked whether it looks like Telegram's default avatar, the reader said no.

Against: folded Ms are a known family (a reader thought of Gmail for a moment). The whole word scored 1 at large size, for the two i's, which is true of the name in any typeface; small and blurred it scored 0. No trademark search was made.

**The pair.** On the site the M is not a badge beside the name. It is the first letter of the name: one drawing, "Miia", with no disc, so there are never two Ms in a row. The disc is for places where a picture stands for her: the Telegram avatar, the browser icon and the social image, whose headline already starts with "Miia".

| File | Use |
| --- | --- |
| `<symbol id="miia-mark">` in the prototypes, `viewBox="0 0 300 114"` | The name with the paper M, for nav and footer. Reads `currentColor`, `--mark-2` and `--mark-3` |
| `brand/logo-wordmark.svg`, `logo-wordmark-night.svg` | The same with fixed colours, for use outside the site |
| `brand/logo-mark.svg` | The M in its disc; the social image |
| `brand/logo-avatar.svg` | Square, full-bleed; the bot card in "How to start" |
| `brand/logo-avatar-1024.png` | The same, ready to upload to BotFather |
| `brand/favicon.svg` | Icon with rounded corners; its M is redrawn for 16 px: level cuts, wider gaps, no paper shadow |

Colours. In the disc files, the same in both themes: ground `#22636a`, white `#fbfdf6` (6.69:1), yellow `#ffdc85` (5.17:1), paper shadow `#e3ab48`. In the name: letters and falling strips are `currentColor`; rising strips `--mark-2`, their shadow `--mark-3` (section 3). The footer is dark in both themes, so `.foot` sets the night pair itself.

Sizes: the drawing is 36 px high in the nav (28 px below 380 px) and 48 px in the footer; the link is at least 44 px high. The link's name is its `aria-label` (`nav.home`), because the drawing holds no text: do not set "Miia" beside it. Never put a ring around the mark, never mirror it, never turn it beyond the 3° hover, and do not put the disc next to the written name.

Favicon, inline (same as `brand/favicon.svg`):

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" role="img" aria-label="Miia"><rect width="640" height="640" rx="150" fill="#22636a"/><g stroke-width="8" stroke-linejoin="round" transform="translate(-6.8 14.9) scale(0.944)"><path fill="#ffdc85" stroke="#ffdc85" d="M80 512Q133 322 134 132L246 132Q203 322 212 512ZM286 340L404 132L480 132L440 300L364 470L300 470Z"/><path fill="#ffffff" stroke="#ffffff" d="M280 470Q237 301 138 132L270 132Q289 301 364 470ZM432 132H556Q540 280 548 400Q552 424 578 414L600 404 612 478Q584 514 534 514Q452 508 440 404Q426 266 432 132Z"/></g></svg>
```

`src/assets/miia-logo.jpg` is an old asset and is deleted.

**Dependency.** Step 1 of "How to start" says "Telegram opens a chat with this picture". The owner uploads `logo-avatar-1024.png` in BotFather before the site goes live. If the avatar stays as it is, the bot card shows `brand/telegram-avatar-current.jpg` and `start.avatarAlt` is rewritten in three languages; the rest of the site can keep the new mark, but then the site and the bot do not match.

## 3. Tokens

Copy the `:root`, `[data-theme="light"]` and `[data-theme="dark"]` blocks from the `<style>` of `landing.html` verbatim into `src/styles/tokens.css`. The interface colours:

| Token | Day | Night | Use |
| --- | --- | --- | --- |
| `--wall` / `--wall-lo` | `#cfe3b4` / `#c5dba7` | `#20433d` / `#1d3d38` | Wallpaper and its doodles: hero, chats, tops of text pages |
| `--floor` / `--floor-lo` | `#f6cf6d` / `#e9bb4e` | `#8a5f2e` / `#734c22` | Question band, closing, floor strip |
| `--skirt` | `#f2f6ea` | `#35594f` | Skirting board |
| `--paper` / `--paper-2` | `#fcfdf9` / `#eef4e4` | `#132a28` / `#1a3532` | Page background / prices, contents, tips |
| `--sun-ground` / `--sky-ground` | `#f9dc8d` / `#cce8fc` | `#5a441d` / `#1b3a56` | Song half / PDF half |
| `--ink` / `--ink-2` | `#17332a` / `#435a50` | `#eef5df` / `#b4c8b4` | Text / secondary text |
| `--line` | `#17332a2b` | `#eef5df2e` | Rules, underlines at rest |
| `--bubble` / `--on-bubble` | `#17332a` / `#f4f9ea` | `#eef5df` / `#17332a` | What a person writes; the chosen question |
| `--btn` / `--on-btn` / `--btn-hover` | `#17332a` / `#ffffff` / `#25503f` | `#ffdc85` / `#17332a` / `#ffe8ad` | Buttons |
| `--under` / `--on-under` / `--on-under-2` | `#17332a` / `#dbe8cd` / `#a9c0a4` | `#0b1c1b` / `#d5e3cb` / `#92aa98` | Footer |
| `--sheet` / `--sheet-ink` / `--sheet-2` | `#ffffff` / `#1f2a26` / `#5b6a63` | `#f1efe2` / `#1f2a26` / `#5b6a63` | White paper: replies, the PDF, price tags, menu |
| `--ring` / `--ring-case` | `#e61e1e` / `#ffffff` | `#f5362f` / `#ffffff` | Pen ring and focus only |
| `--mark-2` / `--mark-3` | `#2f7f86` / `#22636a` | `#ffdc85` / `#e3ab48` | Rising strips of the M in the name and their shadow. `.foot` sets the night pair in both themes |
| `--num` | `#4b7dcb` | `#7ba3de` | Large step numerals and list dots only (4.03:1 by day, so never body text) |

`--a-*` and `--jar-*` are illustration colours. They are not for interface parts.

| Type | Value |
| --- | --- |
| `--t-h1` | `clamp(2.375rem, 1.45rem + 3.5vw, 4.25rem)`, line height 1; in the hero from 1200 px `min(4.6vw, 4.25rem)` |
| `--t-h2` | `clamp(2rem, 1.4rem + 2.5vw, 3.5rem)`, 1.04 |
| `--t-h3` | `clamp(1.5rem, 1.3rem + .8vw, 2rem)`, 1.12 |
| `--t-lede` | `clamp(1.125rem, 1.06rem + .3vw, 1.3125rem)`, 1.5 |
| `--t-body` | 1.125rem, 1.55; long text 1.62 |
| `--t-small` | 1rem. Nothing readable is smaller, except the page number on the drawn PDF and the time badge on the clip |

Headings: Display 800, letter-spacing -0.012em, `text-wrap: balance`. Space: `--gutter` `clamp(20px, 4.4vw, 72px)`, `--wrap` 1280 px plus gutters, `--section` `clamp(72px, 9vw, 136px)` above and below a section. Radii: 10, 18, 28 px; speech bubbles have one 5–6 px corner on the speaker's side. Shadows are hard offsets without blur (paper on a table), only under the PDF sheet, price tags, the sticker and the language menu. Easing: `--ease` `cubic-bezier(.3, .7, .2, 1)`.

Contrast was computed for every text and ground pair: the lowest is 4.93:1. The red ring has at least 3.8:1 against its own white line, which is why the white line is always there.

## 4. Typefaces

One family, **Commissioner** by Kostas Bartsocas, SIL Open Font License 1.1. It covers Ukrainian and Polish. Source: [Google Fonts repository](https://github.com/google/fonts/tree/main/ofl/commissioner), file `Commissioner[FLAR,VOLM,slnt,wght].ttf`; upstream is [kosbarts/Commissioner](https://github.com/kosbarts/Commissioner). Its flare and volume axes give the headings a carved, friendly shape that the text weight does not have, so one family does both jobs.

| CSS family | Cut | Use | Files in `design/v2/fonts/` |
| --- | --- | --- | --- |
| `Commissioner Display` | static, weight 800, FLAR 100, VOLM 100 | headings, buttons, prices, wordmark, questions | `commissioner-display-800-latin.woff2` (21.5 KB), `…-cyrillic.woff2` (11.9 KB) |
| `Commissioner Text` | variable, weight 400–700, FLAR 0, VOLM 0 | everything else (400, 500, 600, 700) | `commissioner-text-400-700-latin.woff2` (36.9 KB), `…-cyrillic.woff2` (22.6 KB) |

The four files are final. Nothing needs downloading: copy them and `OFL.txt` (the licence has to travel with them). The `@font-face` blocks with their `unicode-range` are at the top of the prototype's `<style>`; keep `font-display: swap`. A page in English or Polish still loads the text Cyrillic file because of the word "Українська" in the language list.

To cut them again:

```sh
fonttools varLib.instancer Commissioner.ttf wght=800 slnt=0 FLAR=100 VOLM=100 -o display.ttf
fonttools varLib.instancer Commissioner.ttf wght=400:700 slnt=0 FLAR=0 VOLM=0 -o text.ttf
pyftsubset display.ttf --unicodes=<range> --layout-features='kern,liga,calt,ccmp,locl,mark,mkmk,tnum,lnum,case' --flavor=woff2 --output-file=<name>.woff2
```

`<range>` is the matching `unicode-range` of the `@font-face` block.

## 5. Landing page

Order: nav, Room, Makes (`#what`), Spread, Reads, Chats, Start (`#start`), Prices (`#prices`), Questions (`#questions`), Closing, footer. Nav links point to the four anchors, from every page (`/uk#prices` on Ukrainian pages).

| Section | Up to 699 px | 700–1199 px | From 1200 px |
| --- | --- | --- | --- |
| **Room** `.room` | Text, then the scene, 880 px wide and cut off: it slides sideways by touch and by itself to the chosen object. At night a 56 px mask hides the hard top of the lamplight. Questions wrap under the floor line, the legend on its own row | The whole scene, full width, pulled up 5vw under the text | Text lies on the scene's empty wall, top left, at most 50vw or 46rem; button and note in one row; scene at most 1680 px |
| **Makes** `.makes` | One column: request bubble, picture, title, price | Same; from 900 px two columns 7:5, the clip set lower by `clamp(120px, 15vw, 220px)`, the sticker row across both | Same |
| **Spread** `.spread` | Song on sun yellow, then PDF on sky blue, each full width | From 980 px side by side like an open book, no gap, the outer edges on the 1280 px wrap; gramophone at the foot of the left half | Same |
| **Reads** `.reads` | Photo with the circled button and the reply, then the list in one column; from 640 px in two | From 1000 px photo and list side by side, 6:7 | Same |
| **Chats** `.chats` | Text, then the list of chats, on the wallpaper | From 960 px two equal columns | Same |
| **Start** `.start` | Steps under each other, large blue numeral on the left | From 900 px three columns | Same |
| **Prices** `.prices` | One plan per row: jar left, text right, each on its own plank; jars at 46% | From 960 px one shelf with four jars at 100%, plans under it on hanging price tags; packs and the cost table side by side | Same |
| **Questions** `.faq` | Heading, then `<details>`, the first one open | From 960 px heading left, questions right, 4:8 | Same |
| **Closing** `.closing` | Question, ringed button, note, the dog standing on the bottom edge | Same | Same |

Facts the picture depends on:

- The Room's H1 takes at most two lines from 1200 px. A third line pushes the button into the drawing. Check it in Ukrainian and Polish whenever the title changes.
- Jar: height `300 * (credits / 8,400,000)^(1/3)` px times `--k`, width 0.74 of the height. `--k` is 0.46 on phones and 1 from 960 px (0.62 and 1 for the credit pack; 0.62 and 1.1 on text pages).
- Film strip: one frame per clip, ten a row: exactly 13, 34 and 58.
- The page never says what a credit costs Miia. "Enough for about N pictures" is the plan's credits divided by about 56,000 a picture, 100,000 a song and 190,000 a clip, rounded down. When a price or an allowance changes in the bot, these lines, the jar sizes and the cost table change with it.

## 6. Text pages

All pages use the site's nav and footer. The top is the wall with the title, the lede and one object standing on the floor strip; from 800 px the object is 200 px high beside the title, below that about 104 px beside the date.

- **Privacy, Terms, Refunds**: one template. Up to 999 px the contents are a closed `<details>`, from 1000 px a sticky column of 17rem beside 43rem of text.
- **Contact**: email and Telegram as large links, a button, a tips panel. From 1000 px two columns, 7:5.
- **Changelog**: an ordered list, newest first; from 1000 px the month stands in a 17rem column.
- **Payment received** (`/success-url`): thanks, what happens next, the button to the bot, help; on the right (below up to 899 px) the bubble "Where are my credits?", a ringed jar and the answer. It is shown after a plan, a credit pack and a video pack alike, so it never says "subscription". It has the footer now, because a buyer may need Contact and Refunds.

**Rendering a policy** (`policies.<locale>.json`, keys `privacy`, `terms`, `refund`): `title`, `lede`, `updated`, then for each section a `<section id={id}>` with the heading, every string of `body` as a paragraph, and `list`, when present, as bullets after them. Strings may contain `[text](target)`. A target starting with `http` opens in a new tab with `rel="noopener noreferrer"`; `/terms`, `/privacy` and `/refund` get the locale prefix; `mailto:` stays as it is. `success.help` uses the same syntax. No other markup exists; everything else is plain text. The document title is `<title> | Miia` and the description is `metaDescription`.

## 7. Components and states

| Component | Rest | Hover | Focus (keyboard) | Active / on |
| --- | --- | --- | --- | --- |
| Button | 60 px high, 46 px in the nav, radius 18 / 14 | `--btn-hover` | ring, radius 18 | moves 2 px down |
| Text link | 2 px underline in `--line` | underline in the text colour | ring | |
| Nav link, footer link | no underline | 2 px underline | ring | |
| Mark | the drawn name | turns -3° | ring | |
| Question (radio + label) | half-transparent sheet, 44 px high | white sheet | ring on the label | `--bubble` colours, the ring is drawn, the answer shows |
| Object in the room | | pointer cursor | not focusable, the radio is | same as its question |
| Theme button | lamp; rays only at night | 10% ink ground | ring | |
| Language `<details>` | code and chevron | 10% ink ground | ring | chevron turns, menu opens; the current language on a green ground |
| FAQ `<details>` | question and chevron | underline | ring | chevron turns |
| Contents `<details>` (below 1000 px) | closed | | ring | |

Focus everywhere: `outline: 3px solid var(--ring-case); outline-offset: 3px; box-shadow: 0 0 0 3px var(--ring)`, on `:focus-visible` only. It is red with a white line outside it, so it is visible on every ground. A radio's focus shows on its label.

## 8. Motion

| What | When | How |
| --- | --- | --- |
| Ring in the room | a question is chosen; also once on load for the collar | drawn in 0.7 s by `stroke-dashoffset` (`pathLength="1"`) |
| Television, gramophone notes | while the clip or the song is the chosen question | loops, `--play: running` |
| Lighthouse clip | first time 60% of it is visible | once, 6 s, then it stops |
| Ring around the closing button | scrolling it into view, where `animation-timeline: view()` exists | elsewhere the ring is simply there |
| Ring around the jar on `/success-url` | on load | once, 0.7 s after 0.5 s |
| Scene on a phone | a question is chosen | slides to the object |
| Button, chevron, mark | interaction | 0.15–0.2 s |

Nothing else moves: no entrance effects, no parallax. The theme changes without a transition.

`prefers-reduced-motion: reduce` turns off every animation and transition, smooth scrolling included; all rings are shown complete. No animation library, WebGL or video.

## 9. Without JavaScript, and accessibility

The prerendered HTML holds all text. Choosing a question works by radio buttons and `:has(:checked)`; the FAQ, the contents and the language menu are `<details>`. JavaScript adds the theme button, sliding the scene, playing the clip, and closing the language menu on an outside click or Escape. Without `data-theme` the page is the day version.

- One `h1` a page, headings in order, `<main id="content">`, a skip link as the first focusable element, `lang` on `<html>` and on language links.
- The questions are a `radiogroup` labelled "Where is…"; each radio is described by its answer, so a screen reader hears it on choosing. Arrow keys move between them.
- The scene is one image with a text alternative (`hero.picture`). Labels over the objects are `aria-hidden`: the radios do the same. Other meaningful drawings have an `alt`-style label, decorative ones are hidden.
- Every request bubble starts with a hidden "You:" (`makes.you`).
- The theme button's name says what pressing does (`nav.toDark` or `nav.toLight`).
- Prices, plan names and costs are text, never only a jar. The cost list is a real table with a caption and header cells.
- Targets are at least 44 px high in the nav, the questions and the buttons. Text contrast is at least 4.5:1, rings and focus at least 3:1.
- No sideways page scroll from 320 px up.

## 10. Copy

`copy.*.json` have the same 272 keys. They replace `src/i18n/locales/*.json` as they are, byte for byte: they contain no-break spaces and one word joiner (U+2060, in the Ukrainian title) that hold lines together.

- English: plain sentences, no em dashes.
- Ukrainian: "ви", a short hyphen instead of a long dash, straight quotes, Miia is feminine. Button names and plan names as in the bot (Базовий, Інтелект, Про).
- Polish: "ty" on the marketing pages, "Państwo" in the policies. The bot has no Polish interface, so button names are quoted in English.
- Never claim: testimonials, user counts, ratings, "unlimited", partners, professional advice, model versions, anything the bot cannot do (GIFs, animated stickers, editing video or audio files, reminders, Office files, downloading YouTube). "Thinks harder on request" belongs to paid plans.

`pricing.plans[].id`, `faq.items[].link.to` and `*.meta` are data for the code, not visible text.

## 11. Social image and icons

`og.html` is the source of the image. The three final renders, 1200×630, are `design/v2/shots/og-en.png`, `og-uk.png`, `og-pl.png`. Each language uses its own. The mark on it is the disc, not the drawn name.

Hosting caches `jpg`, `png`, `svg` and `woff2` for a year as immutable. A file with a fixed name in `public/` must get a new name whenever its content changes, the favicon included.

## 12. From prototype to repository

The stack stays: React Router 7 in framework mode, prerendered, CSS modules, i18next, Firebase Hosting. No new dependency.

### Styles

Four global files, loaded in `src/root.tsx` with `?url` as today:

| File | Holds | Replaces |
| --- | --- | --- |
| `styles/fonts.css` | the four `@font-face` blocks, `url("/fonts/…")` | its Google Fonts import |
| `styles/tokens.css` | the token blocks | current tokens |
| `styles/base.css` | from `*,*::before` to `.link:hover`, plus `.you`, `.keys`, `.cost`, `.dots`, `.ringed` and the reduced-motion block | `reset.css`, `global.css` |
| `styles/art.css` | wallpaper, `.jar`, `.film`, `.ring`, `.scene-art`, day and night parts, `.beam`, `.waves`, `.notes`, every `.find:has(…)` rule, every `@keyframes` | `animations.css` |

Everything else becomes the CSS module of its section.

- **`art.css` stays global.** It styles raw SVG whose class names are not hashed, and CSS modules also rename ids (`#find-song`) and animation names (`draw`), which would silently break the rings. If a module needs `draw`, define the keyframes in that module.
- `[data-theme="dark"] .chip` works inside a module as written; attribute selectors are not renamed.
- Keep the prototype's class names inside modules so the two can be compared.

### Drawings

Cut the SVG out of `landing.html` into `src/art/`: `sprite.svg` (the hidden `<svg class="defs">` with all symbols), `scene.svg` (`<svg class="scene-art">`, rings included), `coat.svg` (the photo in Reads). Import them with `?raw` and insert them with `dangerouslySetInnerHTML`. They are our own static files, and hand conversion to JSX of some 25 KB of paths invites mistakes. Put `role="img"` and the translated label on the wrapping element and take them off the raw `<svg>`. Because of the wrapper, `.scene-art { width: 100%; height: auto; overflow: visible }` becomes a rule for the `svg` inside it.

`<ArtSprite />` renders once per page, before the nav. Never hide it with `display: none`: the jars' pattern (`#sweets`) lives in it.

Copy the ring paths of the closing button and the jar, and the pie in the PDF, from the prototypes as they are; they were generated once.

### Components

| File | What to do |
| --- | --- |
| `components/Button` | Restyle. Variants `primary` and `small`; delete `ghost` |
| `components/ArtSprite`, `components/Jar`, `components/Film` | New. `Jar` takes `credits` and draws by the formula in section 5; `Film` takes `clips` |
| `components/RichText` | New. Renders the `[text](target)` syntax of section 6 as elements, never as HTML strings |
| `components/ThemeToggle` | Lamp icon. Two `.vh` spans with `nav.toDark` and `nav.toLight`, shown by day and by night through CSS; an `aria-label` from React state would be wrong after hydration for a dark visitor |
| `components/LangSwitcher` | `<details>` with the three languages. A choice keeps the current page (`/terms` → `/uk/terms`); today it goes to the start page. Keep `miia.lang` and the `lang_switch` event; close the menu after a choice. Delete `Flag.tsx` |
| `components/Icon` | Delete. The chevron and the lamp go inline where they are used |
| `i18n/Trans.tsx`, its CSS and test | Delete: no coloured words in headings |

### Sections

| Prototype | New in `src/sections/` | Replaces |
| --- | --- | --- |
| `.nav` | `Nav` (rewritten) | `Nav` |
| `.room` | `Room` | `Hero`, `PhonePreview` |
| `.makes` | `Makes` | `WhyMiia`, `Capabilities` and its `visuals` |
| `.spread` | `Spread` | |
| `.reads` | `Reads` | |
| `.chats` | `Chats` | |
| `.start` | `Start` | `HowItWorks` |
| `.prices` | `Prices` | |
| `.faq` | `Questions` | |
| `.closing` | `Closing` | `FinalCTA` |
| `.foot` | `Footer` (rewritten; the dead "Telegram channel" link is gone) | `Footer` |
| `.top`, `.doc` | `PageLayout` (rewritten: title, lede, date, prop, contents) and `PolicyPage` | `PageLayout`, `PageSection` |
| `.reach`, `.log` | in `routes/contact.tsx`, `routes/changelog.tsx` with their modules | current bodies |
| `.paid` | `PaymentSuccess` | `SubscriptionSuccess` |

Delete the replaced folders, `src/assets/miia-logo.jpg`, `public/og-image.jpg` and `public/index.html` (the Firebase placeholder; the build writes its own).

### Routes, config, data

- `src/routes.ts`, `react-router.config.ts`, `scripts/generate-sitemap.ts`: `data-security` → `refund` in each `PAGES`. New `routes/refund.tsx`; delete `routes/data-security.tsx`.
- `firebase.json`: add `redirects`, type 301: `/data-security` → `/privacy`, `/uk/data-security` → `/uk/privacy`, `/pl/data-security` → `/pl/privacy`.
- `src/root.tsx`: drop the Google Fonts preconnects. Add `<link rel="icon" href="/miia-icon.svg" type="image/svg+xml">` (a new name, because the old `favicon.svg` is cached for a year; delete it, and `index.html` in the repository root, which framework mode does not use). Preload the display font: Latin for `en` and `pl`, Latin and Cyrillic for `uk`, with `crossOrigin="anonymous"`. Add `theme-color` for both schemes (`#cfe3b4`, `#20433d`).
- `src/lib/inline-scripts.ts`, `src/hooks/useTheme.ts`: keep the keys and the order (stored choice, then the system). Change the last fallback from dark to light.
- `src/i18n/locales/{en,uk,pl}.json` ← `design/v2/copy.*.json`.
- `src/i18n/policies/{en,uk,pl}.json` ← `design/v2/policies.*.json`, imported only by the three policy routes, so the start page does not carry about 90 KB of legal text.
- `src/i18n/pageMeta.ts`: contact and changelog take `pages.<key>.meta`, the policy routes take title and `metaDescription`. Every page gets a description, a canonical link and `hreflang` alternates as the start page has.
- `src/routes/landing.tsx`: use the shared `localeFromRouteId`; per-language `og:image` with width, height and `og:image:alt`; new section list.
- `src/routes/success-url.tsx`: stays `noindex`, ignores its query string, and works in all three languages. The start page's language redirect does not touch it.
- `public/`: `fonts/` (four files and `OFL.txt`), `miia-icon.svg` (from `brand/favicon.svg`), `og-en-2.png`, `og-uk-2.png`, `og-pl-2.png`. `src/assets/logo-avatar.svg` for the bot card.
- Analytics: the `open_telegram` event keeps its name; `surface` is one of `nav`, `room`, `prices`, `closing`, `success`. Do not start analytics on `/success-url`: the address carries a `checkout_id`.

### Tests

Update `Button.test.tsx` (no `ghost`), `useTheme.test.tsx` and `inline-scripts.test.ts` (light fallback). Delete `Trans.test.tsx`. Add:

- the three locale files have the same keys, and so do the three policy files;
- `RichText`: plain text, `http`, `/terms` with a locale prefix, `mailto:`, two links in one string;
- `Jar`: 8,400,000 is 300 high, 250,000 about 93; `Film` draws 13, 34 and 58 frames;
- `Room`: choosing "the chart?" checks its radio, and every radio is described by its own answer;
- the language link of `/uk/terms` for Polish is `/pl/terms`, and of `/` for Ukrainian is `/uk`.

## 13. Before launch (not design work)

1. Upload the avatar (section 2).
2. Open the bot's Subscription screen to everyone. It is hidden from all but one account, while the site and the policies send people there. See `2026-12-27-site-policies.md`.
3. Decide about consent for Google Analytics and about Telegram's Stars rule, both in the same file.

## 14. Acceptance

- [ ] Side by side with `shots/`, every page matches the prototype at 390, 768 and 1440 px in both themes; the landing page also in Ukrainian and Polish.
- [ ] No sideways scroll and no clipped text at 320, 360, 390, 768, 960, 980, 1200, 1440 and 1920 px in three languages.
- [ ] The hero title takes at most two lines from 1200 px in three languages, and the button does not touch the drawing.
- [ ] With JavaScript off: all text is there, a question draws its ring and shows its answer, the FAQ and menus open.
- [ ] With reduced motion: nothing animates, rings are complete.
- [ ] Keyboard only: skip link, nav, button, questions by arrow keys, FAQ, footer; the focus is visible on every ground in both themes.
- [ ] No request to `fonts.googleapis.com` or `fonts.gstatic.com`. Only Commissioner renders text in `en`, `uk` and `pl`.
- [ ] No hydration warning in the console, dark theme included; no flash of the other theme on load.
- [ ] Every page in all three languages is in the build as its own HTML with title, description and canonical link. `/success-url`, `/uk/success-url` and `/pl/success-url` open with a query string, are `noindex` and load no analytics.
- [ ] The three `/data-security` addresses redirect with 301, and nothing links to them.
- [ ] Footer links on every page: Privacy, Terms, Refunds, Contact, Changelog, each in the page's language.
- [ ] Red appears nowhere but in rings and focus.
- [ ] Lighthouse on a phone profile, start page: accessibility and SEO at least 95, performance at least 90, largest paint under 2.5 s (proposed; not measured on the prototype).
- [ ] `npm run typecheck`, `npm run lint`, `npm test` and `npm run build` pass.
