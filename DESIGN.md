# Bore & Bend — design

**Subject.** A domestic plumbing firm in Nottingham (fictional, demonstration
content): repairs and leaks, bathroom and kitchen plumbing, hot water
cylinders, drains, re-piping. **Reader.** A householder with a dripping tap, a
stain on the ceiling, a cylinder that has stopped heating or a bathroom refit
— often unsure what the part is called. **The page's job.** Let them point at
*where* the problem is, describe what they can see or hear, and ask for a
quotation without feeling they have booked anything — and never mistake the
form for an emergency line.

## Name

**Name check (2026-11-30).** *Bore & Bend* is a fictional demonstration
business, renamed before release after a name check. Preliminary searches (the
web and Companies House) found no business of this name in the same trade.
**No legal or trade-mark clearance is claimed** — an owner using this starter
replaces the name with their own.

## The business (research, 2026-11-27)

**What a domestic plumber sells.** Mostly planned work, quoted in advance:
leak finding and repairs (taps, toilets, valves, joints, a damp patch traced
to its source), bathroom plumbing (baths, showers, basins, toilets, moving
pipework for a new layout, alongside a tiler or fitter), kitchen plumbing
(sinks, taps, appliance connections, wastes), hot water (vented and
mains-pressure cylinders, electric water heaters, immersion heaters),
drains and blockages inside the property, and re-piping (old lead or
galvanised steel, new runs, the incoming supply pipe, stopcocks and
isolating valves).

**What a plumber needs before replying.** The kind of job; the fixture or the
part of the home; what the visitor can see or hear (dripping, water where it
shouldn't be, a stain, low pressure, no hot water, a running toilet, banging
pipes, slow drains); the property type (and, for re-piping, its age and the
pipe material — “dull grey and soft” is how most people describe lead);
access (floorboards, solid floors, boxed-in pipes, the loft, an upper-floor
flat, parking); whether the visitor knows where the stopcock is; and whether
they could email photos if asked. The request form asks exactly that, a few
questions per service (`src/site/niche.ts`).

**What the form never asks.** Uploads (the engine takes no attachments, and
the form says photos come later by email, only if useful); door or key-safe
codes, alarm details or when the home is empty (the notes field asks people
not to include them); bank details.

**What a request is not.**
- **Not an emergency line.** Nobody watches a web form around the clock. The
  site says so on the home, request and contact pages (the yellow safety
  notice) and, when a visitor answers “Is water escaping right now?” with yes,
  in the engine's urgent notice beside the business's phone number: turn off
  the stopcock (main water valve) first, then phone a plumber; if you smell
  gas, leave the building and call the National Gas Emergency Service on
  **0800 111 999** (Great Britain; Northern Ireland 0800 002 001 — the owner
  changes it for another country). No “24/7”, no “emergency call-out”, no
  response time anywhere.
- **Not a booking or a price.** Every step says the visitor gets a written
  quotation and decides.

**Regulated work, in general terms.** Work on gas appliances in Great Britain
must be done by a Gas Safe registered engineer; mains-pressure (unvented)
hot water cylinders are notifiable under the Building Regulations and must be
fitted by a competent, qualified installer (G3 is the usual route). The site
says this in general words and claims no registration: the owner adds their
own under About → Registrations and memberships (empty and hidden by default;
CUSTOMIZE.md). Sources read on 2026-11-27: the gas distribution networks'
“smell gas” pages (SGN, Wales & West Utilities, Cadent) for the gas advice and
number; Approved Document G (Welsh Government edition) and trade guidance for
G3.

**No invented claims.** No reviews, ratings, years in business,
certifications, guarantees, response times or outcomes. Demo projects describe
only what their stock photograph shows; no before/after (no genuine matching
pair exists).

## The idea: the pipe map

A home's plumbing is three systems that meet at the fixtures — **cold** from
the main through the stopcock, **hot** from a cylinder or boiler, **waste** to
the drain. Bore & Bend draws them as a transit-style line diagram and makes the
diagram useful: every stop (stopcock, outside tap, cylinder, kitchen sink,
appliances, basin, bath & shower, toilet, drain) is a link that opens the
request form with the service chosen and, where that service asks “Where is
the problem?”, the answer already given (`?service=…&where=…`). The form's
details step then shows a job ticket: “Job — Repairs and leaks · From the
pipe map — Toilet”.

It is a plain ordered list of links (no JavaScript needed; a screen reader
hears “Kitchen sink — taps, sink, waste — on the cold, hot, waste lines.
Start a request”). CSS positions it from three numbers per stop — its
place in the list and the first and last line it touches — so the same list
lies across the page on desktop and stands upright on phones and tablets,
lines running down its left edge. Interchanges are capsules as on a line
map; water drifts slowly along the lines (stopped under reduced motion).

The language carries through the site: services as a **route** (a vertical
pipe with a stop per service, each in its line's colour); “How a quote works”
as four valves on one pipe; the form's progress as a pipe that fills with
water; a copper pipe bending round the hero photograph; one elbow-bent corner
on every photo frame; pill-ended buttons; the three line colours as the
footer's top edge.

The two concepts explored and why A was chosen:
`concepts/plumbing-company-pipe-map/CONCEPT.md` in the collection.

## Composition (home)

1. A full-width headline in wide, heavy Archivo on a drawn metro-tile wall.
2. The photograph (hands tightening a fitting under a sink) in a frame with
   one elbow corner and a copper pipe running round it; the introduction, the
   button and a link to the pipe map beside it.
3. The yellow safety notice, hazard tape down its edge.
4. The pipe map on ink.
5. Services as a route, beside a tall copper-tee photograph.
6. Three jobs (one tall card, two beside it).
7. How a quote works — four valves on one pipe.
8. Areas as pills; the closing band with a copper pipe dropping into it.

## Tokens

| Token | Value | Use |
|---|---|---|
| Paper | `#f6f5f1` | the ground |
| Tile | `#eceae4` | panels, the hero's tile wall |
| White | `#ffffff` | the form card, choices |
| Ink | `#0f1c26` | text (15.9:1 on paper), the pipe map and footer grounds |
| Ink soft | `#46535c` | secondary text (7.3:1 on paper, 6.6:1 on tile) |
| Rule | `#cdd2d2` | rules and borders (decorative) |
| Cold | `#1f63a8` | the cold line; focus ring; progress (5.7:1 on paper) |
| Hot | `#a9481c` | the hot line; the copper words (5.3:1) |
| Waste | `#59636b` | the waste line (5.6:1) |
| Cold / hot / waste on ink | `#5aa6ec` / `#e0824f` / `#9aa5ad` | the pipe map's lines (6.7 / 6.2 / 6.9:1 on ink) |
| Signal | `#f3c93b` | safety notice and urgent notice only (ink text 10.9:1) |
| Error | `#a3261b` | form errors |
| Accent (owner) | Copper `#a3441b` (default), Mains blue `#1d5c9c`, Deep teal `#0c5c5a`, Valve green `#2b6340`, Ink `#13232e` | buttons and links — each ≥ 6.1:1 with white text and ≥ 5.1:1 as text on paper and tile (`src/site/palette.ts`) |

The line colours are fixed — they mean something — so the owner chooses only
the accent.

## Type

- **Archivo** (variable, `@fontsource-variable/archivo` 5.3.0, OFL): wide
  (112–125 %) and heavy (800–900) for the headline, titles and names; the
  condensed cut (75 %, 700) in capitals with tracking for signage labels.
- **Public Sans** (variable, `@fontsource-variable/public-sans` 5.3.0, OFL)
  for reading.
- The latin Archivo file is preloaded (`vite.config.ts`).

### Fallback faces

Metric-matched fallbacks (`@font-face` with `size-adjust` at the top of
`src/styles/index.css`) keep a late web font from re-wrapping the hero. Each
was measured in Chromium on macOS (2026-11-27) as the width of one sample line
in the web font divided by its width in the local font, at the same stretch
and weight:

| Stands in for | Local font | `size-adjust` |
|---|---|---|
| Archivo 113–125 % (the headline, 125 % 900) | Arial Black | 116 % |
| Archivo 100–112.9 % (titles, 112 % 800) | Arial Black | 100.3 % |
| Archivo 50–99.9 % (labels, 75 % 700) | Arial Narrow Bold | 95.1 % |
| Public Sans 100–549 | Arial | 103.1 % |
| Public Sans 550–900 | Arial Bold | 99.7 % |

A device without these fonts falls through to the next family (measured on
macOS only, as for the other starters).

## Accessibility

WCAG 2.2 AA: axe clean on every page and every form step; skip link; visible
focus (blue ring on paper, yellow on ink); 44 px targets (the map's stops,
the route, chips, the footer); every choice is a native radio or checkbox;
reduced motion stops the water drift and every transition; the safety
notice is an `aside` with its own heading.
