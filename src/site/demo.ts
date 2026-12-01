// The demo: a complete fictional Bore & Bend, run entirely in the browser by the
// engine's Demo Engine (`npm run dev:demo`, `npm run build:demo`). It makes
// no Supabase or Resend request and is never indexed. Everything here is
// invented: the business, its contact details (a reserved .example domain and
// an Ofcom drama-range Nottingham number) and the requests. The projects are
// EXAMPLES of how Bore & Bend presents its work, illustrated with real stock
// photographs (Pexels, PHOTOS.md): they describe only what each photograph
// shows — no client, place, date, "before" state or outcome is claimed.
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';

/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
});

export const demo: DemoOptions = {
  niche,
  storageKey: 'bore-and-bend-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'home.eyebrow': 'Plumbing for homes · Nottingham',
    'home.intro': 'Repairs, bathrooms, kitchens, hot water, drains and re-piping across Nottingham — the leak found before anything is replaced, the work explained in plain words.',
    'about.intro': 'Bore & Bend plumbs homes across Nottingham: terraces, semis, flats and the odd farmhouse. We would rather find the cause once than fix the symptom twice.',
    'areas.intro': 'Most of our work is in Nottingham and the suburbs around it. If your street is not listed, ask anyway — we will tell you straight away whether we can help.',
    'footer.note': 'Plumbing for homes in Nottingham.',
    'seo.description': 'Bore & Bend plumbs homes across Nottingham: repairs and leaks, bathroom and kitchen plumbing, hot water cylinders, drains and re-piping. Request a written quotation online.',
  },
  business: {
    name: 'Bore & Bend',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'jobs@bore-and-bend.example',
    phone: '0115 496 0372',
  },
  prices: {
    'repairs-leaks': { startingPriceMinor: null },
    'bathroom-plumbing': { startingPriceMinor: 65000 },
    'kitchen-plumbing': { startingPriceMinor: 18000 },
    'hot-water-cylinders': { startingPriceMinor: null },
    'drains-blockages': { startingPriceMinor: null },
    're-piping': { startingPriceMinor: null },
  },
  areas: [
    { name: 'Sherwood', postcodePrefixes: ['NG5'] },
    { name: 'West Bridgford', postcodePrefixes: ['NG2'] },
    { name: 'Beeston', postcodePrefixes: ['NG9'] },
    { name: 'Mapperley', postcodePrefixes: ['NG3'] },
    { name: 'Lenton', postcodePrefixes: ['NG7'] },
    { name: 'Carlton', postcodePrefixes: ['NG4'] },
    { name: 'City Centre', postcodePrefixes: ['NG1'] },
  ],
  projects: [
    {
      slug: 'walk-in-shower-room',
      title: 'A walk-in shower and vanity',
      summary: 'Example: a frameless glass shower beside a vanity basin, with a towel radiator.',
      story:
        'An example of how a finished job is presented here, illustrated with a stock photograph (credited in the starter). It describes only what the photograph shows.\n\nA frameless glass enclosure over a low shower tray, a riser rail inside, a vanity basin with a mixer tap beside it and a white towel radiator on the end wall.',
      services: ['bathroom-plumbing'],
      featured: true,
      images: [photo('job-walk-in-shower')],
    },
    {
      slug: 'black-sink-and-filter-tap',
      title: 'A black sink with a filter tap',
      summary: 'Example: a composite sink with a mixer tap and a separate drinking-water tap.',
      story:
        'An example illustrated with two stock photographs of one kitchen. A second tap for filtered drinking water needs its own feed and a filter housing in the cupboard below, planned before the worktop is cut.\n\nThe photographs show a black composite sink with a stainless steel mixer tap and a small filter tap beside it.',
      services: ['kitchen-plumbing'],
      featured: true,
      images: [photo('job-black-sink'), photo('job-black-sink-wide')],
    },
    {
      slug: 'curved-shower-room',
      title: 'A shower room with a curved enclosure',
      summary: 'Example: a quadrant shower, a wall-hung toilet and a towel rail in a small room.',
      story:
        'An example illustrated with a stock photograph. In a small room a curved (quadrant) enclosure leaves space at the door; a wall-hung toilet keeps the floor clear, with its cistern behind the tiled panel.\n\nThe photograph shows the enclosure with a rain head and handset, blue patterned tiles behind the toilet and a chrome towel rail.',
      services: ['bathroom-plumbing'],
      featured: true,
      images: [photo('job-shower-room')],
    },
    {
      slug: 'cloakroom-basin',
      title: 'A cloakroom basin and toilet',
      summary: 'Example: a wall-hung basin and toilet in a narrow cloakroom.',
      story:
        'An example illustrated with a stock photograph. Wall-hung fittings make a narrow room easier to clean; their supply and waste pipes run inside the wall.\n\nThe photograph shows a basin with a chrome trap below, a round mirror, a band of red tiles and a wall-hung toilet with a flush plate.',
      services: ['bathroom-plumbing', 'repairs-leaks'],
      images: [photo('job-cloakroom')],
    },
    {
      slug: 'double-vanity-bathroom',
      title: 'A bathroom with a double vanity',
      summary: 'Example: two basins on one vanity, a glass shower and a close-coupled toilet.',
      story:
        'An example illustrated with a stock photograph. Two basins on one unit share a waste run; both need their own isolating valves so either tap can be changed without turning off the house.\n\nThe photograph shows a white double vanity with black taps, a glass shower with scalloped tiles and a patterned floor.',
      services: ['bathroom-plumbing'],
      images: [photo('job-family-bathroom')],
    },
    {
      slug: 'shower-riser-rail',
      title: 'A shower handset on a riser rail',
      summary: 'Example: a handset on an adjustable rail, fed from a thermostatic valve.',
      story: 'An example illustrated with a stock photograph. The photograph shows a chrome shower handset on a riser rail, running, against white tiles.',
      services: ['bathroom-plumbing'],
      images: [photo('job-shower-riser')],
    },
  ],
  leads: [
    { name: 'Nell Ashworth', service: 'repairs-leaks', ageHours: 2, status: 'new', area: 'Sherwood', seen: false, note: 'Stain on the kitchen ceiling under the bathroom.' },
    { name: 'Idris Coulter', service: 'hot-water-cylinders', ageHours: 26, status: 'contacted', area: 'Mapperley' },
    { name: 'Maya Lindqvist', service: 'bathroom-plumbing', ageHours: 70, status: 'quote_sent', estimatedValueMinor: 310000, area: 'Beeston' },
    { name: 'Joseph Okoro', service: 're-piping', ageHours: 170, status: 'won', estimatedValueMinor: 420000, area: 'Lenton' },
  ],
  owner: { email: 'owner@bore-and-bend.example', password: 'bore-and-bend-demo' },
};

export default demo;
