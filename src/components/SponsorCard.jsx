import { ArrowUpRightIcon } from './icons';

// Hover-Geräte: Beschreibung erscheint als Overlay. Touch-Geräte: Beschreibung steht direkt unter dem Namen.
const SponsorCard = ({ name, ort, logo, beschreibung, url }) => {
  const Wrapper = url ? 'a' : 'div';
  const linkProps = url
    ? { href: url, target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hall-line bg-hall-raised transition-colors duration-300 hover:border-accent focus-visible:border-accent"
    >
      {/* Absolut positioniert, damit hohe Logos das feste Seitenverhältnis nicht aufblähen */}
      <div className="relative aspect-[3/2] shrink-0 bg-white">
        <img
          src={logo}
          alt={`Logo ${name}`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-5 transition-transform duration-500 ease-out-expo group-hover:scale-105 lg:p-6"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 lg:p-6">
        <p className="font-display text-lg font-black leading-tight tracking-[-0.01em]">{name}</p>
        {ort && <p className="mt-1 text-sm text-ink-subtle">{ort}</p>}
        <p className="mt-3 text-sm text-ink-muted [@media(hover:hover)]:hidden">{beschreibung}</p>
        {url && (
          <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-accent [@media(hover:hover)]:hidden">
            Website <ArrowUpRightIcon className="h-4 w-4" />
            <span className="sr-only">(öffnet in neuem Fenster)</span>
          </span>
        )}
      </div>

      <div
        className="pointer-events-none absolute inset-0 hidden translate-y-3 flex-col justify-center bg-hall/95 p-6 lg:p-8 opacity-0 backdrop-blur-sm transition duration-300 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:hover)]:flex"
      >
        <p className="line-clamp-6 text-[15px] leading-relaxed text-ink">{beschreibung}</p>
        {url && (
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
            Website besuchen <ArrowUpRightIcon className="h-4 w-4" />
            <span className="sr-only">(öffnet in neuem Fenster)</span>
          </span>
        )}
      </div>
    </Wrapper>
  );
};

export default SponsorCard;
