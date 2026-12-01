# Making Bore & Bend yours

Most of the website is the owner's to change in the dashboard, without code.
A few things are code on purpose: the layout, the services' questions, the
colours a design can carry, the bundled photographs.

## In the dashboard (`/admin/`)

**Settings** — the business's name (it is the wordmark, the page titles and
the footer), phone, email, address, messaging link, the website's address,
**Region and currency** (language, time zone, currency — prices show only
once a currency is chosen), **Service areas** (name + postcode beginnings),
taking online requests on or off, the **urgent notice** (shown with your phone number when a visitor answers “Is water escaping right now?” with yes — keep it honest: a request form is not an emergency line, and it must never promise a response time), **Email** (the sender
name and address request emails come from — a separate setting: change the
sender name too when you rename the business). The default words
of the website name no business and no town: read every section of
**Website** anyway and make it yours.

**Services** — names, summaries, descriptions, starting price and price note,
a photo per service, which services are offered, and the request form's
questions. In a description, lines that start with `- ` become the
**Included** list on the service page; blank lines separate paragraphs.

**Projects** — the portfolio: title, place (a neighbourhood, never a street
address), month, services, summary, story and photos. Give a pair of photos
the roles **Before** and **After** with the same pair number and the project
page shows a before-and-after comparison. Only published projects are public.

**Website** — the words and pictures of `src/site/content.ts`:

| Section | What it controls |
|---|---|
| Brand | logo (optional; otherwise the pipe mark and the name are set as the wordmark), accent colour (Copper, Mains blue, Deep teal, Valve green, Ink — every one keeps text readable), the short descriptor beside the name |
| Home page — top | the line above the headline, the headline (put words between `*asterisks*` to set them in copper), the introduction, the main photo, the button and the second link (by default to the pipe map) |
| Safety notice | the yellow notice on the home, request and contact pages: show it or not, its title, the water line (the stopcock first) and the gas line (leave, call the gas emergency number). **The default gas number, 0800 111 999, is Great Britain's National Gas Emergency Service**; Northern Ireland's is 0800 002 001; elsewhere use your country's. Never turn it into an emergency promise (“24/7”, “emergency call-out”) unless you really run one |
| Pipe map | show it or not, its title and introduction. The stops and lines themselves are code (`src/components/PipeMap.tsx`): each links to the request form with its service chosen; a stop whose service you removed opens the form without one |
| Home page — sections | the services and projects titles and introductions, the four steps of “How a quote works”, the closing call to action |
| About page | title, introduction, text, photo, up to four principles, and **Registrations and memberships** — empty by default and hidden while empty |
| Service areas page | title, introduction, photo (the list itself is in Settings) |
| Contact page | introduction, when you answer (optional) |
| Questions and answers | up to eight, shown on Contact and Request a quote |
| Privacy page | the text. **Check it against how you really handle requests before publishing** |
| Footer | short line, legal line (company number…), Instagram, “Owner sign-in” link on or off |
| Search engines | the home page's description |

Save draft → Preview → Publish. Published words show at once; the pages search
engines read change at the next build (README, “Publishing”).

## Gas, unvented cylinders and your registrations

The starter invents no registration, licence, certificate, guarantee or
response time — and neither should you. What the defaults say, and why:

- **Gas.** In Great Britain, work on gas appliances (boilers, gas water
  heaters) must be done by a Gas Safe registered engineer. The hot water
  questions and the FAQ say gas work is done only by a registered gas
  engineer, without claiming that you are one. If you are, add your
  registration number under **Website → About page → Registrations and
  memberships**, and change the FAQ answer “Do you work on gas boilers?”.
- **Mains-pressure (unvented) cylinders** are notifiable work under the
  Building Regulations and must be fitted by a competent, qualified installer
  (the usual qualification in England and Wales is G3). The service text
  says so; add your own qualification or scheme membership to
  **Registrations and memberships** if you hold one, or say who does that
  part for you.
- **Emergencies.** The form, the safety notice and the urgent notice all say
  the form is not an emergency line. If you do offer out-of-hours work, say so
  in your own words, with the conditions — and only if it is true.

## Selling outside the UK

The demo business is in Nottingham, so the samples are British: English as
written in the UK, pounds, the London time zone, metres and postcodes. A
business elsewhere changes these in the dashboard, without code:

- **Settings → Region and currency.** *Language and region* (a code such as
  `en-US`, `en-IE`, `fr-FR`) sets how dates and amounts are written and
  the language every page declares (`<html lang>`, written into the pages at
  the next build). *Currency* — choose it before entering prices: it cannot
  change once amounts are recorded. *Time zone* — request times and the dates
  visitors may choose follow it (a new installation starts on UTC).
  *Measurements* — metric or imperial.
- **The gas emergency number** in the safety notice and the urgent notice is Great Britain's: change both (Website → Safety notice; Settings → urgent notice).
- **Phone numbers.** Write the public phone (Settings → Contact methods) the
  way your customers dial it. The call link keeps only the digits and a
  leading `+`, so the international form (`+33 1 23 45 67 89`) works from
  anywhere. Visitors may type any number of 6–15 digits, with spaces,
  brackets, dots, dashes and a leading `+`.
- **Words that are code.** The form's own labels (“Postcode”, “Your name”…)
  and the page furniture are English in
  `src/quote/QuoteForm.tsx` and `src/components`; change them there for
  another language or for “ZIP code”. Everything the owner writes is in the
  dashboard.

## In the code

| To change | Edit | Then |
|---|---|---|
| The services and their questions for a **new** installation | `src/site/niche.ts` | `setup` installs them in a new project. On a running website, change them in the dashboard instead — never reuse an option id for a different meaning |
| The defaults of the dashboard's fields, or add a field | `src/site/content.ts` (+ the component that shows it) | Keep field ids: they are the stored keys |
| The accent colours the owner may choose | `src/site/palette.ts` → `ACCENTS` | Each must keep 4.5:1 contrast with white text and as text on the paper (`#f6f5f1`) and tile (`#eceae4`) backgrounds — check before adding one |
| The pipe map's stops, lines and the service each opens | `src/components/PipeMap.tsx` → `STOPS` | A stop's `service` is a service slug; `where` answers that service's place question (`fixture` or `drain_where` in `niche.ts`) |
| The line colour of a service (cold, hot, waste) | `src/site/model.ts` → `serviceLine` | Unknown services are drawn on the cold line |
| Colours, type, spacing | `src/styles/index.css` (tokens at the top) | DESIGN.md says what each is for |
| The demo | `src/site/demo.ts` | Fictional data only: `.example` addresses, drama-range phone numbers |
| The address and indexing | `.env` → `SITE_URL`, `SITE_INDEXING=off` | — |

### Replacing the bundled photographs

The bundled photographs are real stock photographs under the Pexels licence
(PHOTOS.md; credits in ASSETS.md) — illustration, never your business's work.
They fill the home page, the service pages and the About and Areas pages
until the owner uploads photos in the dashboard — the dashboard's photos
always win. Projects never use bundled photos on a live website.

To change the bundled set itself: put your masters (at least 2000 px wide)
in a folder **outside** the repository, edit `photos.json` (one entry per
photo: id, master file, widths, crop, alternative text), then in this folder:

```bash
npm install --no-save sharp@0.34.5          # once: the image tool (not part of the website)
node scripts/process-photos.mjs --masters <folder>
```

It writes AVIF and WebP at three or four widths to `public/photos/` and the
registry `src/site/photos.generated.ts`. Update PHOTOS.md with where each
photo came from and its licence. Never hotlink; never use a photo whose
licence you cannot state.

### What to leave alone

- The request form's rules (validation, request keys, retries, a changed
  form, a paused business) belong to the engine's form controller. Change the
  layout in `src/quote/QuoteForm.tsx`, never the rules.
- `src/site/templates.tsx` renders the same components the browser does; the
  data it embeds is public data only. Never pass it anything private.
- The dashboard is the engine's (`/admin/`). Do not build another one.
