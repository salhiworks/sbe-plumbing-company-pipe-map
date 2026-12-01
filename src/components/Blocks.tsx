import { useState, type ReactNode } from 'react';
import { currencyExponent, formatMoney, type Business, type ProjectImage, type ProjectSummary, type Service } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { coverImage, flag, imagePairs, list, monthLabel, paragraphs, serviceLine, text } from '../site/model';
import type { PhotoId } from '../site/photos.generated';
import { BundledPicture, MediaPicture } from './Picture';
import { telHref } from './Layout';

/** The bundled photograph for each of the six default services (used until the owner uploads one). */
export const SERVICE_PHOTOS: Record<string, PhotoId> = {
  'repairs-leaks': 'service-repairs',
  'bathroom-plumbing': 'service-bathroom',
  'kitchen-plumbing': 'service-kitchen',
  'hot-water-cylinders': 'service-cylinders',
  'drains-blockages': 'service-drains',
  're-piping': 'service-repiping',
};

export function ServiceImage({ service, sizes, priority, className }: { service: Service; sizes: string; priority?: boolean; className?: string }) {
  if (service.image) return <MediaPicture image={service.image} sizes={sizes} priority={priority} className={className} />;
  const bundled = SERVICE_PHOTOS[service.slug];
  return bundled ? <BundledPicture id={bundled} sizes={sizes} priority={priority} className={className} /> : <div className={`${className ?? ''} picture-blank`} aria-hidden="true" />;
}

/** "From £450", or null without a price or a currency. */
export function priceOf(service: Service, business: Business): string | null {
  if (service.startingPriceMinor === null || !business.currency) return null;
  const major = service.startingPriceMinor / 10 ** currencyExponent(business.currency);
  const label = Number.isInteger(major)
    ? new Intl.NumberFormat(business.locale || 'en-GB', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(major)
    : formatMoney(service.startingPriceMinor, business.currency, business.locale);
  return `From ${label}`;
}

/**
 * The services as a route: one stop per service on a vertical pipe, each stop
 * coloured by the line it belongs to (cold, hot, waste).
 */
export function ServiceRoute({ services, headingLevel = 3 }: { services: Service[]; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  if (!services.length) return <p className="empty">Services will appear here once they are published.</p>;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <ol className="route">
      {services.map((s) => {
        const price = priceOf(s, data.business);
        return (
          <li key={s.slug} className={`route-stop route-stop--${serviceLine(s.slug)}`}>
            <a className="route-link" href={href(`/services/${s.slug}/`)}>
              <span className="route-dot" aria-hidden="true" />
              <Heading className="route-name">{s.name}</Heading>
              {s.summary ? <p className="route-summary">{s.summary}</p> : <span />}
              <span className="route-price">
                {price ?? s.priceNote ?? ''}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function ProjectMeta({ project }: { project: ProjectSummary }) {
  const { data } = useSite();
  const month = monthLabel(project.completedMonth, data.business.locale);
  const parts = [project.place, month].filter(Boolean);
  return parts.length ? <p className="meta">{parts.join(' · ')}</p> : null;
}

export function ProjectTile({ project, sizes, headingLevel = 3, wide = false }: { project: ProjectSummary; sizes: string; headingLevel?: 2 | 3; wide?: boolean }) {
  const { data } = useSite();
  const href = useHref();
  const cover = coverImage(project);
  const hasPair = imagePairs(project.images).pairs.length > 0;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const line = serviceLine(project.services[0]?.slug ?? '');
  return (
    <article className={`job-card job-card--${line}${wide ? ' job-card--wide' : ''}`}>
      <a href={href(`/projects/${project.slug}/`)} className="job-card-link">
        <div className="job-card-image">
          {cover ? <MediaPicture image={cover} sizes={sizes} alt="" /> : <div className="picture-blank" aria-hidden="true" />}
          <span className="job-card-tags" aria-hidden="true">
            {hasPair ? <span className="tag">Before / after</span> : null}
            {data.mode !== 'live' ? <span className="tag tag--quiet">Demonstration</span> : null}
          </span>
        </div>
        <Heading className="job-card-title">{project.title}</Heading>
      </a>
      <ProjectMeta project={project} />
      {project.services.length ? <p className="job-card-services">{project.services.map((s) => s.name).join(' · ')}</p> : null}
    </article>
  );
}

/**
 * Before and after, side by side as built. Once the page is interactive it
 * becomes one frame with a slider (a native range input: keyboard and
 * screen reader friendly).
 */
export function BeforeAfter({ before, after, sizes }: { before: ProjectImage; after: ProjectImage; sizes: string }) {
  const mounted = useMounted();
  const [split, setSplit] = useState(50);
  if (!mounted) {
    return (
      <div className="before-after before-after--static">
        <figure>
          <MediaPicture image={before} sizes={sizes} />
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <MediaPicture image={after} sizes={sizes} />
          <figcaption>After</figcaption>
        </figure>
      </div>
    );
  }
  return (
    <figure className="before-after before-after--slider" style={{ ['--split' as string]: `${split}%` }}>
      <div className="before-after-frame">
        <MediaPicture image={after} sizes={sizes} className="before-after-after" />
        <MediaPicture image={before} sizes={sizes} className="before-after-before" />
        <span className="before-after-label before-after-label--before" aria-hidden="true">
          Before
        </span>
        <span className="before-after-label before-after-label--after" aria-hidden="true">
          After
        </span>
        <span className="before-after-handle" aria-hidden="true" />
      </div>
      <label className="before-after-control">
        <span className="visually-hidden">Compare before and after: percentage of the before photo shown</span>
        <input type="range" min={0} max={100} step={1} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-valuetext={`${split}% before, ${100 - split}% after`} />
      </label>
      <figcaption className="visually-hidden">
        Before: {before.alt}. After: {after.alt}.
      </figcaption>
    </figure>
  );
}

/** How a quote works: four stops along one horizontal pipe (a vertical one on phones). */
export function Process() {
  const { data } = useSite();
  const steps = list<{ title?: string; body?: string }>(data.values, 'process.steps').filter((s) => (s.title ?? '').trim());
  if (!steps.length) return null;
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="section-head">
        <p className="label">From request to quotation</p>
        <h2 id="process-title" className="section-title">
          {text(data.values, 'process.title') || 'How a quote works'}
        </h2>
      </div>
      <ol className="process-run">
        {steps.map((s, i) => (
          <li key={i} className="process-stop">
            <span className="process-valve" aria-hidden="true">
              {i + 1}
            </span>
            <h3>{s.title}</h3>
            {s.body ? <p>{s.body}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * The safety notice: a request form is not an emergency line. Water: the
 * stopcock first. Gas: leave and call the gas emergency number. Owner-editable
 * words, always shown in the same yellow signage panel.
 */
export function SafetyNotice({ compact = false, headingId = 'safety-title' }: { compact?: boolean; headingId?: string }) {
  const { data } = useSite();
  const v = data.values;
  if (!flag(v, 'safety.show')) return null;
  const water = text(v, 'safety.water');
  const gas = text(v, 'safety.gas');
  const phone = data.business.phone;
  return (
    <aside className={`safety${compact ? ' safety--compact' : ''}`} aria-labelledby={headingId}>
      <h2 id={headingId} className="safety-title">
        <span className="safety-sign" aria-hidden="true">
          !
        </span>
        {text(v, 'safety.title') || 'Not an emergency line'}
      </h2>
      <div className="safety-body">
        {water ? (
          <p className="safety-item safety-item--water">
            <span className="safety-kind">Water</span>
            {water}
          </p>
        ) : null}
        {gas ? (
          <p className="safety-item safety-item--gas">
            <span className="safety-kind">Gas</span>
            {gas}
          </p>
        ) : null}
        {phone && !compact ? (
          <p className="safety-item safety-item--call">
            <span className="safety-kind">Urgent</span>
            Urgent, once it’s safe? Phone <a href={telHref(phone)}>{phone}</a> rather than using the form.
          </p>
        ) : null}
      </div>
    </aside>
  );
}

export function Faq({ headingId = 'faq-title' }: { headingId?: string }) {
  const { data } = useSite();
  const items = list<{ question?: string; answer?: string }>(data.values, 'faq.items').filter((q) => (q.question ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section faq" aria-labelledby={headingId}>
      <div className="section-head">
        <h2 id={headingId} className="section-title">
          {text(data.values, 'faq.title') || 'Questions'}
        </h2>
      </div>
      <div className="faq-list">
        {items.map((q, i) => (
          <details key={i} className="faq-item">
            <summary>{q.question}</summary>
            {paragraphs(q.answer ?? '').map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}

export function ClosingBand({ service }: { service?: string }) {
  const { data } = useSite();
  const href = useHref();
  const heading = text(data.values, 'home.closingTitle');
  const body = text(data.values, 'home.closingBody');
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-inner">
        <span className="closing-pipe" aria-hidden="true" />
        <h2 id="closing-title" className="display closing-title">
          {heading || 'Tell us what’s going on.'}
        </h2>
        <div className="closing-side">
          {body ? <p>{body}</p> : null}
          <a className="button button--light button--large" href={href(service ? `/quote/?service=${encodeURIComponent(service)}` : '/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Request a quote'}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, intro, children }: { eyebrow?: ReactNode; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      {eyebrow ? <div className="label">{eyebrow}</div> : null}
      <h1 className="display page-title">{title}</h1>
      {intro ? <p className="page-intro">{intro}</p> : null}
      {children}
    </header>
  );
}
