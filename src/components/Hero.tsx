import { useHref, useSite } from '../site/context';
import { image, text } from '../site/model';
import { BundledPicture, MediaPicture } from './Picture';

/** "Plumbing, *properly routed.*" → the asterisked words in copper. */
export function Headline({ text: value }: { text: string }) {
  const parts = value.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

/**
 * The home page's top: the headline across the full width, then the
 * photograph in a frame with one elbow-bent corner, a copper pipe running
 * along two of its edges, and the introduction beside it.
 */
export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const intro = text(v, 'home.intro');
  const secondaryLabel = text(v, 'home.secondaryLabel');
  const secondaryLink = text(v, 'home.secondaryLink');
  const mapShown = v['map.show'] === true;
  // A link to the pipe map waits for the map; a link to the portfolio waits for a project.
  const secondary = (secondaryLink === '#pipe-map' && !mapShown) || (secondaryLink.startsWith('/projects') && !data.projects.length) ? '' : secondaryLink;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-head">
        {text(v, 'home.eyebrow') ? <p className="label">{text(v, 'home.eyebrow')}</p> : null}
        <h1 id="hero-title" className="display hero-title">
          <Headline text={text(v, 'home.headline') || data.business.name} />
        </h1>
      </div>
      <div className="hero-body">
        <figure className="hero-figure">
          <div className="hero-frame">
            {own ? (
              <MediaPicture image={own} sizes="(min-width: 64em) 60vw, 100vw" priority className="hero-picture" />
            ) : (
              <BundledPicture id="hero-pipework" sizes="(min-width: 80em) 820px, (min-width: 64em) 60vw, 100vw" priority className="hero-picture" />
            )}
          </div>
          <span className="hero-pipe" aria-hidden="true" />
          {!own ? <figcaption className="hero-caption">Demonstration photograph</figcaption> : null}
        </figure>
        <div className="hero-side">
          {intro ? <p className="hero-intro">{intro}</p> : null}
          <div className="hero-actions">
            <a className="button button--accent button--large" href={href('/quote/')}>
              {text(v, 'home.primaryCta') || 'Request a quote'}
            </a>
            {secondaryLabel && secondary ? (
              <a className="link-arrow" href={secondary.startsWith('/') ? href(secondary) : secondary}>
                {secondaryLabel}
              </a>
            ) : null}
          </div>
          <p className="hero-promise">A request is not a booking: you get a written quotation and decide.</p>
        </div>
      </div>
    </section>
  );
}
