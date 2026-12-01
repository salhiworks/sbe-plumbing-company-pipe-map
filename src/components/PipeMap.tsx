// The pipe map — Bore & Bend's signature. A home's water system drawn as a
// schematic line diagram: three lines (cold from the main, hot from the
// cylinder or boiler, waste to the drain) and the stops where they meet a
// fixture. Each stop is a real link into the request form with the right
// service chosen and, where the service asks it, the place already answered
// (`?service=…&where=…`, read in QuoteForm.tsx).
//
// One list renders every width: on wide screens the stops sit side by side and
// the lines run across; on phones the same list stands upright and the lines
// run down its left edge. Positions come from the stop's index, so both axes
// share one set of numbers (--at, --from, --to). Plain links — it works
// without JavaScript, and a screen reader hears an ordered list of stops.
import type { CSSProperties } from 'react';
import { useHref, useSite } from '../site/context';
import { text, type Line } from '../site/model';

interface Stop {
  id: string;
  label: string;
  /** What a visitor might call about here, in a few words. */
  note: string;
  lines: Line[];
  service: string;
  /** The answer this stop gives to the service's place question (fixture / drain_where), if any; links carry the stop's id as `where`. */
  where?: string;
}

export const STOPS: Stop[] = [
  { id: 'stopcock', label: 'Stopcock', note: 'Stiff, leaking or hard to find', lines: ['cold'], service: 'repairs-leaks', where: 'stopcock' },
  { id: 'outside-tap', label: 'Outside tap', note: 'Dripping, split or new', lines: ['cold'], service: 'repairs-leaks', where: 'outside-tap' },
  { id: 'cylinder', label: 'Cylinder', note: 'No hot water, or a new one', lines: ['cold', 'hot'], service: 'hot-water-cylinders' },
  { id: 'kitchen-sink', label: 'Kitchen sink', note: 'Taps, sink, waste', lines: ['cold', 'hot', 'waste'], service: 'kitchen-plumbing' },
  { id: 'appliances', label: 'Appliances', note: 'Washing machine, dishwasher', lines: ['cold', 'waste'], service: 'kitchen-plumbing' },
  { id: 'basin', label: 'Basin', note: 'Taps, basin, trap', lines: ['cold', 'hot', 'waste'], service: 'bathroom-plumbing' },
  { id: 'bath-shower', label: 'Bath & shower', note: 'Fitting, valves, enclosures', lines: ['cold', 'hot', 'waste'], service: 'bathroom-plumbing' },
  { id: 'wc', label: 'Toilet', note: 'Running, leaking, won’t flush', lines: ['cold', 'waste'], service: 'repairs-leaks', where: 'wc' },
  { id: 'drain', label: 'Drain', note: 'Slow, blocked or smelly', lines: ['waste'], service: 'drains-blockages', where: 'several' },
];

export const LINE_NAMES: Record<Line, string> = { cold: 'Cold — from the main', hot: 'Hot — from the cylinder or boiler', waste: 'Waste — to the drain' };
const LINES: Line[] = ['cold', 'hot', 'waste'];
const pct = (i: number) => `${((i + 0.5) / STOPS.length) * 100}%`;

/** The span of each line: from its first stop to its last. */
function span(line: Line): { from: string; to: string } {
  const at = STOPS.map((s, i) => (s.lines.includes(line) ? i : -1)).filter((i) => i >= 0);
  return { from: pct(at[0]!), to: pct(at[at.length - 1]!) };
}

export function quoteLink(service: string, where?: string): string {
  return `/quote/?service=${encodeURIComponent(service)}${where ? `&where=${encodeURIComponent(where)}` : ''}`;
}

export function PipeMap() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const offered = new Set(data.services.map((s) => s.slug));
  const repiping = data.services.find((s) => s.slug === 're-piping');
  return (
    <section className="pipemap-section" id="pipe-map" aria-labelledby="pipe-map-title">
      <div className="pipemap-head">
        <p className="label label--light">The pipe map</p>
        <h2 id="pipe-map-title" className="display pipemap-title">
          {text(v, 'map.title') || 'Where’s the problem?'}
        </h2>
        {text(v, 'map.intro') ? <p className="pipemap-intro">{text(v, 'map.intro')}</p> : null}
        <ul className="pipemap-legend" aria-label="The three lines">
          {LINES.map((l) => (
            <li key={l} className={`legend legend--${l}`}>
              <span className="legend-swatch" aria-hidden="true" />
              {LINE_NAMES[l]}
            </li>
          ))}
        </ul>
      </div>
      <div className="pipemap">
        <div className="pipemap-lines" aria-hidden="true">
          {LINES.map((l) => {
            const s = span(l);
            return <span key={l} className={`pipemap-line pipemap-line--${l}`} style={{ '--from': s.from, '--to': s.to } as CSSProperties} />;
          })}
        </div>
        <ol className="pipemap-stops">
          {STOPS.map((stop, i) => {
            const service = offered.has(stop.service) ? stop.service : null;
            return (
              <li key={stop.id} className="stop" data-stop={stop.id} style={{ '--at': pct(i), '--r1': LINES.indexOf(stop.lines[0]!), '--r2': LINES.indexOf(stop.lines[stop.lines.length - 1]!) } as CSSProperties}>
                {LINES.map((l) => (stop.lines.includes(l) ? <span key={l} className={`stop-node stop-node--${l}`} aria-hidden="true" /> : null))}
                {stop.lines.length > 1 ? <span className="stop-connector" aria-hidden="true" /> : null}
                <a className="stop-link" href={href(service ? quoteLink(service, stop.id) : '/quote/')}>
                  <span className="stop-label">{stop.label}</span>
                  <span className="stop-note">{stop.note}</span>
                  <span className="visually-hidden"> — on the {stop.lines.join(', ')} {stop.lines.length > 1 ? 'lines' : 'line'}. Start a request</span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
      {repiping ? (
        <p className="pipemap-foot">
          The pipes in between are a job too — old lead or steel, patched runs, a weak supply.{' '}
          <a className="link-arrow link-arrow--light" href={href(`/services/${repiping.slug}/`)}>
            {repiping.name}
          </a>
        </p>
      ) : null}
    </section>
  );
}
