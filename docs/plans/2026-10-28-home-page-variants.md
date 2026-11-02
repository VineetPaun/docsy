# Home page: five design directions

Date: 2026-10-28
Status: done. Direction 1, Card Catalog, was chosen on 2026-10-30 and is now
the home page `/` (`app/page.tsx`, `components/landing/`). Directions 2–5 and
the `/page/*` routes were deleted; their sections below are kept only as the
record of what was compared.

---

## 1. The brief, pinned down

**Product.** Docsy. You make a notebook, add sources (PDF, DOCX, TXT, web
pages, YouTube videos) and ask questions. Answers come only from those
sources, with inline `[1]` citations that open the exact passage. A notebook
can also be turned into a spoken audio overview, read by one narrator.

**Audience.** Students, researchers, analysts, writers: people who already
have a pile of material and need to find what is in it, and prove where it
came from.

**Primary job of the page.** Get a visitor to create their first notebook
(`/dashboard`, which routes through Clerk sign-in). Secondary: sign in.

**The characteristic thing.** Every direction below is built around the
citation, a claim tied to the passage it came from. That is what separates
Docsy from a general chatbot, so it gets the hero in all five, each time
shown in a different form.

**Facts the copy may use** (and nothing beyond them):

| Fact                                                                                              | Source of truth                                       |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Uploads: PDF, DOCX, TXT; plus web URLs and YouTube                                                | `lib/source-upload.ts`                                |
| Answers only from your sources, with `[n]` citations that open the passage                        | chat route + prompt guard                             |
| Audio overview: a one-narrator spoken summary, script saved with it                               | `hooks/use-audio-overview.ts`                         |
| Notebooks are private to your account; sources do reach the AI providers to answer your questions | `components/landing/features.tsx` (keep this honesty) |
| Pick the model you chat with                                                                      | `app/api/models`                                      |

No invented stats, logos, testimonials or user counts. No "now in public
beta" unless that is still true at build time.

**Each design owns its words.** Copy, headline, example notebook, icons and
anything else differ freely between the five. The only shared rule is the
table above: every product claim must be true. YouTube citations carry no
timestamp (transcripts are stored as plain text), so no design may show one.
The CTA on every page leads to `/dashboard`; sign-in to `/sign-in`.

**Every design ships light and dark,** with the existing `ThemeToggle`
(`components/theme-toggle.tsx`, skinned per page through its `className`) in
its header. None forces a theme.

---

## 2. The five directions at a glance

| #   | Name         | Metaphor                    | Format                                                  | Base colour                      | Type                               | The one bold thing                                       |
| --- | ------------ | --------------------------- | ------------------------------------------------------- | -------------------------------- | ---------------------------------- | -------------------------------------------------------- |
| 1   | Card Catalog | Library index drawer        | Stacked physical cards, drawer that pulls open          | Bottle-green and manila          | Zilla Slab + Courier Prime         | Cards flip through the drawer and one gets stamped `[1]` |
| 2   | Receiver     | 1970s hi-fi tuner           | One-screen instrument; a tuning dial drives the content | Brushed aluminium, signal orange | Archivo (width axis only)          | Drag the needle to tune between "stations"               |
| 3   | Transit Map  | Metro wayfinding diagram    | Long vertical map drawn as you scroll                   | White, five line colours         | Overpass                           | A question rides a line from sources to answer           |
| 4   | Highlighter  | A study desk at giant scale | Kinetic wall of text, almost no chrome                  | Paper white, fluoro inks         | Newsreader + Atkinson Hyperlegible | A highlighter stroke sweeps the cited sentence           |
| 5   | Desktop      | 1990s operating system      | Draggable windows on a desktop                          | Teal desktop, grey bevels        | Silkscreen + IBM Plex Sans         | The product demo is a set of windows you can move        |

They differ on every axis that matters: light vs dark default, serif vs slab
vs grotesque vs pixel, centred vs left vs free-floating layout, scrolling vs
single-screen vs windowed, static vs scroll-driven vs drag-driven.

---

## 3. Direction 1: Card Catalog (`/page/1`)

**Concept.** Before search engines, a library's index was a drawer of typed
cards, each pointing to the exact shelf and page. Docsy does the same job for
your own pile of sources. The page is that drawer.

**Palette**

| Token         | Light                       | Dark (drawer at night)          | Use                                     |
| ------------- | --------------------------- | ------------------------------- | --------------------------------------- |
| `--cat-wood`  | `#1F3B2D` bottle green      | `#0E1C15`                       | Page ground, drawer body                |
| `--cat-card`  | `#EADFB8` manila            | `#C9BE97` (dimmed card)         | Cards                                   |
| `--cat-ink`   | `#24211C` typewriter ribbon | `#24211C` (cards keep dark ink) | Card text                               |
| `--cat-stamp` | `#B3261E` rubber-stamp red  | `#E0574F`                       | Citation stamps, CTA                    |
| `--cat-brass` | `#B8934A`                   | `#D1AE63`                       | Drawer pulls, label holders, focus ring |
| `--cat-rule`  | `#9DB5D6` card ruling blue  | `#7A93B5`                       | The ruled lines on each card            |

The ground is green, not cream: the manila only appears on cards, so the
page does not fall into the warm-paper default.

**Type.** Zilla Slab 600/700 for drawer labels and the headline (it reads as
an engraved brass label holder). Courier Prime 400/700 for everything typed on
a card. Monospace here is the material of the card itself, not a garnish on
small labels. Scale: 16 / 20 / 28 / 44 / 72 px (major-third-ish), card text
fixed at 16–18 px.

**Layout**

```
┌──────────────────────────────────────────────────────────┐
│ [brass label] Docsy                     Sign in  [Create]│
├──────────────────────────────────────────────────────────┤
│                                                          │
│   Every answer,             ┌───────────────────────┐    │
│   filed with its            │ ▢ climate-report.pdf  │    │
│   source.                   │───────────────────────│    │
│                             │ Q. What drove the     │    │
│   Short paragraph.          │    2023 rise?         │    │
│   [Create a notebook]       │ A. Ocean heat ... [1] │ ◄─ stamped
│                             │      p. 14, ¶ 3       │    │
│                             └───────────────────────┘    │
│                         cards behind, fanned, tabs up    │
├──────────────────────────────────────────────────────────┤
│  THE DRAWER  (horizontal card fan, three tab dividers)   │
│  [Add sources]  [Ask]  [Listen]  ← tab dividers          │
│  each divider fronts 2–3 cards with real examples        │
├──────────────────────────────────────────────────────────┤
│  Privacy card (one card, typed, signed off)              │
├──────────────────────────────────────────────────────────┤
│  Drawer front: brass pull = final CTA                    │
└──────────────────────────────────────────────────────────┘
```

Left-aligned headline, cards right. Card text is left-aligned, ragged right,
like a typewriter. Below `md` the card stack drops under the headline and the
drawer becomes a vertical stack.

**Sections**

1. Hero: headline left, a single "answer card" right with three cards fanned
   behind it (a PDF, a web page, a YouTube transcript).
2. The drawer: three tab dividers (Add sources, Ask, Listen). Selecting a
   divider brings its cards forward. Built on shadcn `Tabs`; the tab triggers
   are styled as the raised divider tabs.
3. One privacy card, typed in full.
4. Drawer front: the final CTA is the brass pull.

**The motion moment.** On load, the fanned cards riffle once (about 600 ms)
and the front card receives a red `[1]` stamp with a slight rotation and ink
bleed. Nothing else moves on its own. With `prefers-reduced-motion`, the
stamp is simply present.

**Details that make it.** A punched hole at the bottom centre of every card.
Ruled blue lines inside the card. The citation on the card reads like a
call number: `p. 14, ¶ 3`. Slight per-card rotation (±0.6°), never more.

**shadcn.** `Button` (restyled stamp/brass), `Tabs` (the dividers),
`Card` as the base of each index card, `Badge` for file-type tags.

**Dark mode.** The drawer at night: wood goes near-black green, cards dim
slightly but keep dark ink, the stamp brightens to stay above 4.5:1 on the
card.

**Self-review.** First draft used cream paper as the whole page background
with a serif headline: that is the warm-paper default. Moved paper onto the
cards only and put the page on bottle green. First draft also used a
typewriter font for the headline; swapped to a slab so the headline reads as
a label and the typing stays on the cards.

---

## 4. Direction 2: Receiver (`/page/2`)

**Concept.** A notebook is a set of stations; a question tunes into them. The
page is a hi-fi receiver faceplate, in the tradition of 1970s industrial
audio design. It suits the audio-overview feature, and it lets the whole page
be one instrument instead of a scroll of sections.

**Palette**

| Token             | Light (brushed aluminium)      | Dark (black anodised, backlit dial) | Use                         |
| ----------------- | ------------------------------ | ----------------------------------- | --------------------------- |
| `--rx-plate`      | `#D9DAD6`                      | `#1C1D1F`                           | Faceplate                   |
| `--rx-plate-edge` | `#B9BBB6`                      | `#2A2C2F`                           | Bevels, panel seams         |
| `--rx-ink`        | `#1A1A1A` (pure printed black) | `#E6E4DC`                           | Legends                     |
| `--rx-needle`     | `#F2540C` signal orange        | `#FF6A1F`                           | Needle, active station, CTA |
| `--rx-dial`       | `#F4F1E4` (dial glass, light)  | `#F5B84A` amber backlight glow      | The dial window             |
| `--rx-led`        | `#2FA84F`                      | `#46D36A`                           | "Signal locked" LED only    |

**Type.** Archivo only, using its width axis as the design device: dial
numbers and station legends in Archivo Condensed (wdth 62), headline in
Archivo Expanded (wdth 125) at weight 800. One family, three widths. Scale:
13 / 16 / 21 / 28 / 56 / 96 px.

**Layout**

```
┌──────────────────────────────────────────────────────────┐
│ DOCSY  model RX-1                       Sign in  [power] │
├──────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────┐ │
│ │  SOURCES     ASK      CITE      LISTEN       (dial)  │ │
│ │  |----|----|----|----|-▌--|----|----|----|----|      │ │
│ │                        ▲ needle                      │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│  ◉ signal          ┌─────────── display ──────────────┐  │
│  [tuning knob]     │ station content (changes as you  │  │
│                    │ tune: copy + a small live demo)  │  │
│                    └──────────────────────────────────┘  │
│                                                          │
│ ════ speaker grille (perforated) ═══  [Create a notebook]│
└──────────────────────────────────────────────────────────┘
          below: one short "spec sheet" and footer
```

Everything sits on a strict grid of panel seams; text left-aligned within
each panel. On mobile the dial stays horizontal (the condensed legends fit at
360px), the knob is dropped, and the display, preset keys and call to action
stack below it.

**Stations** (each a position on the dial):

1. Sources: the file types and links it takes, shown as a playlist.
2. Ask: a typed question and an answer streaming in.
3. Cite: the `[1]` in the answer expands to show the passage, page number and
   file name.
4. Listen: a waveform and a short transcript of the narrator talking about
   the notebook. No play button: no sample recording is committed, so the
   station shows the script's opening, which is saved with every overview.

**Interaction.** The tuning dial is a shadcn `Slider` (0–3 in quarter steps,
so it gets keyboard arrows, focus and ARIA for free), skinned as the dial
window. Between stations the display shows the nearest one and the LED goes
out. The preset keys under the display are a shadcn `Tabs` list driven by
the same value, so screen readers get a proper tablist and a click on a key
moves the needle. The legends printed on the glass are decoration.

**The motion moment.** On load the needle sweeps from left to the Ask
station and the LED goes green ("signal locked"). After that, all motion is
the user's: turning the dial.

**Details.** Perforated speaker grille as a CSS radial-gradient dot field.
Machined knob with a single indicator line; it pictures the dial position and
is not a second control. Spec sheet below the fold is a two-column table of
honest specs (formats, 50 sources per notebook, 25 notebooks, citation style,
one-narrator audio). Example notebook: the history of FM radio.

**shadcn.** `Slider` (added via CLI, plus a local `thumbProps` pass-through so
the thumb can carry `aria-label` / `aria-valuetext`), `Tabs`, `Button`. No
`Tooltip`: the knob is decorative, so there is nothing to label.

**Dark mode.** The best version of this page: black anodised plate, dial
glows amber, needle orange. Worth considering as the default.

**Self-review.** First draft was a dark page with one orange accent, which is
the near-black-plus-one-accent default. Fixed by making light mode a real
brushed-aluminium plate with its own legend black, and letting the dark mode
earn its look through the backlit dial (amber glass, not a flat accent).
Dropped a monospace font for the dial numbers in favour of condensed Archivo.

---

## 5. Direction 3: Transit Map (`/page/3`)

**Concept.** A question is a journey. Sources are stations, a citation is
where the line stops, and the answer is the terminus. The page is a metro
diagram in the Vignelli tradition: 45° angles, round station dots, one
typeface, colour carrying all the meaning.

**Palette**

| Token              | Light            | Dark (night map)    | Use                                       |
| ------------------ | ---------------- | ------------------- | ----------------------------------------- |
| `--tm-ground`      | `#FFFFFF`        | `#14213D` deep navy | Map ground                                |
| `--tm-ink`         | `#1C1C1C`        | `#F2F2F2`           | Station names, body                       |
| `--tm-line-pdf`    | `#E4002B` red    | `#FF4D5E`           | PDF line                                  |
| `--tm-line-web`    | `#0072CE` blue   | `#4FA3FF`           | Web page line                             |
| `--tm-line-video`  | `#00A651` green  | `#3DDC84`           | YouTube line                              |
| `--tm-line-answer` | `#FFC72C` yellow | `#FFD24D`           | The answer line (all lines merge into it) |

Colour is information here: each source type has its line, and the legend
says so. No decorative colour anywhere else.

**Type.** Overpass (a free face derived from the US highway signage type)
in 400/700/900. Station names in 700, sentence case, set beside the dots.
Headline in 900 at large size. Scale: 14 / 17 / 22 / 30 / 48 / 80 px.

**Layout**

```
┌──────────────────────────────────────────────────────────┐
│ ● Docsy                                 Sign in  [Create]│
├──────────────────────────────────────────────────────────┤
│  Ask your sources.                                       │
│  Arrive at an answer you can check.                      │
│                                                          │
│  ━━━━●━━━━━━━━━━●━━━━━━━━┓   red: report.pdf             │
│  ━━━━━━━●━━━━━━━━━━━━━━━━┫   blue: article (web)         │
│  ━━━━━━━━━━━●━━━━━━━━━━━━┛   green: lecture (YouTube)    │
│                          ┃                               │
│                          ● Interchange: your question    │
│                          ┃  (yellow from here)           │
│                          ●── [1] p. 14  ← cited stop     │
│                          ●── [2] lecture  ← transcript   │
│                          ◉ Terminus: the answer          │
│                          ┃                               │
│               (continues down the page)                  │
│     ● Add sources ── ● Ask ── ● Listen   (route strip)   │
│     ◉ Create a notebook  (final terminus = CTA)          │
└──────────────────────────────────────────────────────────┘
```

Left-aligned throughout; the map is the spine and text hangs off the
stations. On mobile the three source lines stack and merge sooner; the map
stays a single vertical spine with labels on the right.

**Sections** are stations on one continuous line:

1. Hero: three source lines merge at the "your question" interchange.
2. Cited stops: each citation is a station with its passage as the station
   label (page number for PDFs; transcripts have no page or timestamp).
3. Route strip: Add sources, Ask, Listen as three stops (a real sequence).
4. Privacy as a "line rule" sign, the one boxed element on the page.
5. Terminus: the CTA.

**The motion moment.** One scroll-linked draw. As you scroll, the yellow
answer line extends down the page using `stroke-dashoffset` (CSS
`animation-timeline: view()` where supported, static fully drawn fallback
elsewhere). Station dots fill as the line reaches them. That is the only
motion. Reduced motion: line fully drawn.

**Details.** A proper map legend in the corner. Station dots are interchange
rings where lines meet. A "You are here" marker beside the CTA.

**shadcn.** `Button`, `Badge` (line legend), `Tooltip` on station dots.

**As built.** The example notebook is the 1919 Boston molasses flood. The
map is one vertical spine at every width (no horizontal lines entering from
the left): the three source lines start one after another, bend 45° into the
question interchange, and the yellow line runs on through the cited stops,
the route bullets, the rules sign and the terminus. From `lg` each section
has a sticky name board left of the map. The tooltip on a cited dot quotes
the claim that passage backs (the passage is already printed beside the
dot); dot and `[n]` link to each other. Light-mode yellow fails 3:1 on white,
so the line carries a 1.5px ink casing, as printed maps do. Each stretch
draws with `clip-path` under `@supports (animation-timeline: view())`.

**Dark mode.** Night map: navy ground, lines brightened, still at least 3:1
against the ground for the lines and 4.5:1 for text.

**Self-review.** First draft put each section in a card beside the map, which
is the SaaS card kit. Removed all cards; text hangs directly off stations.
Also dropped numbered markers on the hero lines, because those are parallel
sources, not a sequence; the only numbers left are citation numbers and the
three real steps.

---

## 6. Direction 4: Highlighter (`/page/4`)

**Concept.** Reading with a highlighter is the oldest form of "find the part
that matters." The page is a passage of a real-looking source set enormous,
and Docsy's answer is a highlight stroke across the sentence it cites. The
type is the whole design.

**Palette**

| Token           | Light (paper)        | Dark (blacklight)          | Use                               |
| --------------- | -------------------- | -------------------------- | --------------------------------- |
| `--hl-paper`    | `#FBFBF8` cool white | `#17121F` violet-black     | Ground                            |
| `--hl-graphite` | `#2B2B30`            | `#D8D3E3`                  | Body passage                      |
| `--hl-yellow`   | `#FFF04A`            | `#F7FF3C` (glows under UV) | The cited sentence                |
| `--hl-pink`     | `#FF7AC6`            | `#FF5FCF`                  | Second citation                   |
| `--hl-blue`     | `#6FE0FF`            | `#3FE8FF`                  | Third citation                    |
| `--hl-faded`    | `#9A9AA2`            | `#6E6880`                  | Un-highlighted, out-of-scope text |

In dark mode, the highlights glow (a soft `text-shadow`/`box-shadow` of the
ink colour) like fluorescent ink under UV light. Highlighted text keeps dark
ink in both modes so contrast stays above 7:1.

**Type.** Newsreader (variable, optical size axis) for the giant passage,
set at `opsz` 72 and 5–7vw. Atkinson Hyperlegible for UI and supporting copy,
because it is built for legibility and the passage is deliberately huge and
partly faded. Serif body gets 1.55 line-height; sans UI gets 1.45. Scale:
16 / 20 / 26 / 40 / clamp(48px, 6vw, 112px).

**Layout**

```
┌──────────────────────────────────────────────────────────┐
│ Docsy                                   Sign in  [Create]│
├──────────────────────────────────────────────────────────┤
│                                                          │
│  The rise in global surface temperature                  │
│  over 2023 was ██████████████████████████  (yellow)      │
│  ██ driven largely by ocean heat uptake ██ [1]           │
│  and a developing El Niño, while aerosol                 │
│  changes played a smaller ███████████ [2] (pink)         │
│                                                          │
│  ┌ margin, right ──────────────┐                         │
│  │ You asked: what drove the   │                         │
│  │ 2023 rise?                  │                         │
│  │ [1] climate-report.pdf p.14 │                         │
│  │ [2] lecture (YouTube)       │                         │
│  └─────────────────────────────┘                         │
│                                                          │
│  Ask your documents. See the sentence                    │
│  every answer came from.   [Create a notebook]           │
├──────────────────────────────────────────────────────────┤
│ Three steps, each a short passage with its own highlight │
│ colour: Add sources (yellow), Ask (pink), Listen (blue)  │
└──────────────────────────────────────────────────────────┘
```

Passage left-aligned, ragged right (never justified at this size). The
"margin" note sits right on desktop and becomes a footnote block under the
passage on mobile. Line length of supporting copy capped at 60ch.

**Sections**

1. Hero: the giant passage with two highlighted citations and the margin note
   showing the question and where each citation points.
2. The headline sits below the passage, small by comparison: the source text
   is the hero, the pitch is the caption.
3. Three steps, each a short passage at a smaller size with one stroke in its
   own colour.
4. Privacy and CTA as plain text, highlighted once.

**The motion moment.** On load, the yellow stroke sweeps left to right across
the cited sentence (a `background-size` transition on a `mark`, ~900 ms,
slight ease-out like a hand slowing), then the `[1]` appears. The pink one
follows 300 ms later. Hovering or focusing a citation in the margin
re-highlights its passage. Reduced motion: strokes present on load.

**Details.** Highlights have ragged ends (an SVG mask on the `mark`), slight
overlap past the word edges, and a 1–2° skew, so they read as a real pen
rather than a CSS background. Use semantic `<mark>`.

**shadcn.** `Button`, `Tooltip` on each citation (shows file + page),
`Card` for the margin note on mobile only.

**As built.** The example is `krakatoa-1883.pdf`, pages 14 and 15, framed by
a caption as an example notebook's text. Faded text is real content, so it
was darkened to pass 4.5:1 (`#66666e` light, `#938ca8` dark), and dark pink
moved to `#ff70d4` to keep dark ink above 7:1. Wrapping inline text cannot
skew, so slanted mask caps stand in for the 1–2° skew. Citation numbers and
margin footnotes are links to each other; re-highlighting on hover is CSS
`:has()`, so the folder has no client code of its own.

**Dark mode.** Blacklight: violet-black ground, highlights glow. This is the
most striking dark mode of the five.

**Self-review.** First draft set the passage in a broadsheet layout with
columns and hairline rules, which is the newspaper default. Replaced with one
huge single-column passage and no rules at all. Also cut a handwritten font
for margin notes; it read as kitsch and hurt legibility.

---

## 7. Direction 5: Desktop (`/page/5`)

**Concept.** The home page is a computer you can use. A desktop with three
windows open: your sources, a chat, and an audio player. You can drag them,
focus them, close them. The pitch is the product, demonstrated in a form
anyone recognises instantly.

**Palette**

| Token           | Light                    | Dark ("night shift") | Use                     |
| --------------- | ------------------------ | -------------------- | ----------------------- |
| `--os-desk`     | `#008281` desktop teal   | `#0B3B3B`            | Desktop ground          |
| `--os-chrome`   | `#C3C3C3` window grey    | `#3A3A3F`            | Window frames           |
| `--os-bevel-hi` | `#FFFFFF`                | `#5A5A62`            | Top/left bevel          |
| `--os-bevel-lo` | `#7B7B7B`                | `#1C1C20`            | Bottom/right bevel      |
| `--os-title`    | `#000080` navy title bar | `#3B5BDB`            | Active window title bar |
| `--os-ink`      | `#000000`                | `#E9E9EC`            | Text                    |

Pure `#000000` ink and real bevels rather than shadows: the depth comes from
1px light/dark edges, the way the original interfaces did it.

**Type.** Silkscreen (a pixel face) for window titles, menu bar and desktop
icon labels only. IBM Plex Sans 400/600 for every sentence inside windows, so
reading is comfortable. Sizes stay small and fixed as in an OS: 12 / 14 / 16
/ 20, plus one large window-title headline at 40–56px in Silkscreen.

**Layout**

```
┌──────────────────────────────────────────────────────────┐
│ ▣ Docsy  File  Notebook  Help              Sign in  12:04│ ← menu bar
├──────────────────────────────────────────────────────────┤
│ [pdf]                                                    │
│ report     ┌─ Sources ───────────[_][□][x]┐              │
│            │ ▢ climate-report.pdf  2.1 MB │              │
│ [www]      │ ▢ nasa.gov/article           │  ┌─ Listen ─┐│
│ article    │ ▢ youtube.com/lecture        │  │ ▶ ▮▮▮▮▯▯ ││
│            └──────────────────────────────┘  │ narrator  ││
│ [yt]          ┌─ Ask ───────────────[_][□][x]┐└──────────┘│
│ lecture       │ > What drove the 2023 rise?  │            │
│               │ Ocean heat uptake [1] and a  │            │
│               │ developing El Niño [2].      │            │
│               │ ┌ [1] report.pdf, p.14 ────┐ │            │
│               │ └ "…passage…" ─────────────┘ │            │
│               └──────────────────────────────┘            │
│ ┌ Welcome ─────────────────┐                              │
│ │ Ask your documents. Every│                              │
│ │ answer shows its source. │                              │
│ │ [Create a notebook]      │                              │
│ └──────────────────────────┘                              │
├──────────────────────────────────────────────────────────┤
│ [Start] Sources | Ask | Listen | Welcome                  │ ← taskbar
└──────────────────────────────────────────────────────────┘
```

Windows are absolutely positioned on desktop at `lg` and up. Below `lg` there
is no dragging: windows become a vertical stack of full-width panels in a
fixed order (Welcome, Ask, Sources, Listen) and the taskbar becomes a jump
menu. Text inside windows is left-aligned.

**Sections.** There are no scroll sections. The desktop is one viewport tall
on large screens. Under it, a single "Read me.txt" window (scrollable page
content below the fold) holds the three steps and the privacy line, for
people and crawlers who want plain text.

**Interaction.**

- Drag windows by the title bar (pointer events, constrained to the desktop).
- Click to focus: z-order changes, title bar turns navy.
- Close a window: it minimises to the taskbar; clicking the taskbar button
  restores it. Nothing is lost.
- In the Ask window, clicking `[1]` opens a small "passage" window, the same
  pattern the real product uses.
- Keyboard: every window is a `section` with a heading; title bars are
  focusable, arrow keys move a focused window by 16px, the taskbar buttons
  restore and focus windows. Draggability is an enhancement, never required.

**The motion moment.** On load, windows open in sequence with the classic
"zoom rectangle" outline (an outline grows from the taskbar button to the
window, ~150 ms each). After that, motion is only what the user does.
Reduced motion: windows simply present.

**shadcn.** `Button` (bevel-skinned), `Dialog` for the citation passage
window on mobile, `Tabs` for the stacked-window fallback is not needed (a
plain list is enough). The draggable window frame itself is hand-written: no
shadcn equivalent exists for a free-floating draggable panel. `resizable.tsx`
is not a fit; it splits a layout, it does not float windows.

**As built.** The example notebook is the Voyager Golden Record (a PDF with
a page, a YouTube transcript and a web page; three citations). The menu bar
keeps only the mark, Sign in and the theme switch: no fake File/Notebook/Help
menus and no clock, which would only be decoration and a hydration risk. The
Start button is the call to action, "Create a notebook". Close minimises to
the taskbar (focus moves to that window's taskbar button); clicking the front
window's taskbar button minimises it, as on the original. The passage opens
as its own draggable window on the desk and as a shadcn `Dialog` below `lg`.
Title bars are navy by default and only grey out on an unfocused floating
window, so server markup and phones never show a grey bar. Below `lg` the
taskbar is a jump list at the top of the stack. Desk icon labels use Plex,
not Silkscreen, because a pixel face at 14px is hard to read; the three file
icons are pictures (hidden from assistive tech) and Read me.txt is a link.
Contrast changes from the table: inactive title bars `#6b6b6b` (white text
5.3:1, the classic `#808080` fails), dark bevel highlight `#8e8e98` instead
of `#5a5a62` so one edge of every control clears 3:1 on the graphite chrome.

**Dark mode.** Night shift: dark teal desktop, graphite windows, blue active
title bar.

**Self-review.** First draft was a dark terminal with a green prompt, which
is the near-black-with-acid-green default and also the obvious "AI" image.
Replaced with a light, colourful 1990s desktop. Also dropped a fake boot
sequence; it delayed the content for a joke.

---

## 8. Implementation plan

**Routes.** Five static folders, each a server component that composes its
own sections:

```
app/page/1/page.tsx   Card Catalog
app/page/2/page.tsx   Receiver
app/page/3/page.tsx   Transit Map
app/page/4/page.tsx   Highlighter
app/page/5/page.tsx   Desktop
```

Separate folders rather than `app/page/[n]`, because each page loads
different fonts and has nothing in common to share; a dynamic segment would
only add a switch statement.

**Components.** One folder per direction, kebab-case files, named PascalCase
exports, matching `components/landing/`:

```
components/home-variants/
  catalog/      hero.tsx, drawer.tsx, index-card.tsx, ...
  receiver/     faceplate.tsx, dial.tsx, stations.tsx, ...
  transit/      route-map.tsx, station.tsx, ...
  highlighter/  passage.tsx, highlight-mark.tsx, ...
  desktop/      desktop.tsx, window-frame.tsx, taskbar.tsx, ...
```

Each folder has its own `content.ts` (its copy and example notebook) and a
co-located CSS file. `catalog/` is the reference for the pattern.

```

```

Server components by default. `"use client"` only on the interactive islands:
the catalog tabs, the receiver dial, the desktop window manager, the transit
scroll fallback (if CSS scroll timelines need a JS fallback).

**Fonts.** `next/font/google` declared inside each route's `page.tsx` and
applied as CSS variables on that page's wrapper, so each page downloads only
its own faces. Faces: Zilla Slab, Courier Prime, Archivo (with `wdth` axis),
Overpass, Newsreader (with `opsz`), Atkinson Hyperlegible, Silkscreen, IBM
Plex Sans. All free (Google Fonts), per the no-paid-services rule.

**Colour.** Each direction defines its tokens as CSS custom properties scoped
to its wrapper class (`.home-catalog`, `.home-receiver`, ...) in a co-located
CSS file, with a `.dark &` block for dark mode, so `next-themes` keeps
working. Nothing is added to the global `:root`.

**Auth gate.** Done: `"/page/(.*)"` is in `isPublicRoute` in `proxy.ts`.

**Re-skinning shadcn.** `tailwind-merge` does not dedupe across variants, so
a base class like `[a]:hover:bg-primary/80` survives a page's own
`hover:bg-…`. Put the skin in the page's CSS file, unlayered and scoped under
the page's wrapper class; unlayered rules beat Tailwind's layered utilities.

**Tooltips portal to `<body>`,** outside the page wrapper, so wrapper-scoped
tokens and font variables do not reach them. Directions 3 and 4 declare
their fonts in a `fonts.ts`, pass the font variable to `TooltipContent`, and
scope their token blocks as `.home-x, .x-tip`.

**Icons.** `@hugeicons/react` only, where icons are needed at all. Most of
these pages draw their own glyphs (stamps, station dots, bevel buttons) in
SVG/CSS.

**Quality floor, all five.**

- Responsive down to 360px wide; each direction's mobile layout is described
  above.
- Visible keyboard focus in each page's own style (brass ring, orange ring,
  line-colour ring, highlighter ring, dotted OS focus rectangle).
- `prefers-reduced-motion` turns each page's single motion moment into its
  end state.
- Contrast: text 4.5:1, large text and meaningful graphics 3:1, in both light
  and dark. Check the fluoro inks and the manila card with a contrast tool
  before shipping.
- One `h1` per page; real headings; `<mark>` for highlights; the desktop
  windows are `section`s with headings.
- No `console` calls.

**Tests.**

- Extend `e2e/landing.e2e.ts`: each `/page/n` renders anonymously (no
  redirect) and exposes a "Create a notebook" link to `/dashboard`. Done for
  `/page/1` to `/page/5`.
- Add the routes to the axe pass in `e2e/accessibility.e2e.ts`, in both
  colour schemes. Done for `/page/1` to `/page/5`.
- Run `bunx tsc --noEmit`, `bun test`, `bun run test:convex`, `bun run
format` before calling it done.

**Order of build.** Independent folders, so they can be built in parallel,
one subagent per direction.
