import DotList from './DotList';

// Kopfbereich der Unterseiten: Seitenname klein, kurze Aussage gross (letzte Zeile orange), Stichworte darunter
const PageHero = ({ eyebrow, lines, tagline, image, imageAlt, imagePosition = 'center' }) => (
  // Höchstens knapp die halbe Bildschirmhöhe, damit der Inhalt sofort sichtbar ist
  <header className="page-hero relative isolate flex min-h-[20rem] items-end overflow-hidden pt-16 md:min-h-[24rem] lg:min-h-[min(27rem,46svh)]">
    <img
      src={image}
      alt={imageAlt}
      className="absolute inset-0 -z-10 h-full w-full object-cover"
      style={{ objectPosition: imagePosition }}
    />
    {/* Unten und links dunkel für den Text, oben rechts bleibt das Foto sichtbar */}
    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-hall via-hall/50 to-hall/15" />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-hall/70 via-hall/30 to-transparent" />
    <div className="container-hero pb-10 md:pb-12 lg:pb-14">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent sm:text-sm sm:tracking-[0.3em]">{eyebrow}</p>
      <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] font-black uppercase leading-[0.92] tracking-[-0.03em]">
        {lines.map((line, index) => (
          <span key={line} className={`block ${index === lines.length - 1 ? 'text-accent' : ''}`}>
            {line}
          </span>
        ))}
      </h1>
      {tagline && <DotList items={tagline} className="mt-6 text-ink-muted" />}
    </div>
  </header>
);

export default PageHero;
