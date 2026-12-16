import PageHero from '../components/PageHero';
import { ArrowUpRightIcon } from '../components/icons';
import { EVENT } from '../data/event';
import { usePageTitle } from '../hooks/usePageTitle';
import heroImage from '../assets/img/web/buehne-pink.webp';

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3221.6060286791535!2d8.064365875581265!3d47.56259206859855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4790442b0c1c43b7%3A0x8d90be5d33259318!2sStadthalle%20-%20Laufenburg!5e1!3m2!1sde!2sch!4v1755765238733!5m2!1sde!2sch';

const PUBLIC_TRANSPORT = [
  { name: 'Zug', detail: 'Bahnhof Laufenburg' },
  { name: 'Bus', detail: 'Haltestelle Spital Laufenburg' },
];

const PARKING = [
  { name: 'Parkplatz beim oberen Stadttor', detail: 'Begrenzte Anzahl Parkplätze verfügbar' },
  { name: 'Parkhaus Restaurant Warteck', detail: 'Überdachte Parkmöglichkeit' },
  { name: 'Parkhaus Stadthalle', detail: 'Weitere Parkmöglichkeit' },
];

// Unterkünfte für Besucher mit Kombiticket; Gehzeiten ab der Stadthalle
const ACCOMMODATIONS = [
  { name: 'Haus am Schlossberg', place: 'CH-5080 Laufenburg', way: '10 Min. zu Fuss', url: 'https://hausamschlossberg.ch/' },
  { name: 'Brutsches Rebstock', place: 'DE-79725 Laufenburg (Baden)', way: '15 Min. zu Fuss', url: 'https://www.hotel-rebstock-laufenburg.de/' },
  {
    name: 'Bett und Beggeli Marianne',
    place: 'CH-5082 Kaisten',
    way: '15 Min. zu Fuss zum Bahnhof, dann 5 Min. mit dem Bus nach Kaisten',
    url: 'https://www.bb-marianne.com/',
  },
];

// Offene Liste wie im Programm der Startseite: feine Linien statt Kästen
const PlaceList = ({ places }) => (
  <ul className="mt-6 border-t border-hall-line">
    {places.map(({ name, detail }) => (
      <li key={name} className="flex flex-col gap-1 border-b border-hall-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <span className="font-semibold">{name}</span>
        <span className="text-sm text-ink-muted sm:text-right">{detail}</span>
      </li>
    ))}
  </ul>
);

// Titel eines Blocks: kleine Zeile in Amber (optional), darunter der Titel in Archivo
const BlockTitle = ({ label, children }) => (
  <header>
    {label && <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">{label}</p>}
    <h2 className="mt-2 font-display text-2xl font-black uppercase tracking-[-0.03em] md:text-3xl">{children}</h2>
  </header>
);

const Anreise = () => {
  usePageTitle('Anreise');

  return (
    <>
      <PageHero
        eyebrow="Anreise"
        lines={['So kommst du', 'zur Stadthalle.']}
        tagline={['Zug', 'Bus', 'Auto', 'Übernachten']}
        image={heroImage}
        imageAlt="Blick von hinten durch die Stadthalle Laufenburg auf die beleuchtete Bühne"
        imagePosition="center 45%"
      />

      <section className="section">
        <div className="container-content grid gap-14 lg:grid-cols-2 lg:gap-16">
          <article className="flex flex-col">
            <BlockTitle label="Empfohlen">Öffentlicher Verkehr</BlockTitle>
            <PlaceList places={PUBLIC_TRANSPORT} />
            <a href="https://www.sbb.ch" target="_blank" rel="noopener noreferrer" className="btn-pill-secondary mt-8 self-start">
              Verbindung suchen
              <ArrowUpRightIcon />
              <span className="sr-only"> im SBB-Fahrplan (neues Fenster)</span>
            </a>
          </article>

          <article>
            <BlockTitle label="Parkplätze beschränkt">Mit dem Auto</BlockTitle>
            <PlaceList places={PARKING} />
          </article>
        </div>

        <div className="container-content mt-24">
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-hall-line pt-8">
            <div>
              <BlockTitle>Standort</BlockTitle>
              <p className="mt-2 text-ink-muted">
                {EVENT.venue}, {EVENT.postalTown}
              </p>
            </div>
            <a href={EVENT.routeUrl} target="_blank" rel="noopener noreferrer" className="btn-pill-secondary">
              Route planen
              <ArrowUpRightIcon />
              <span className="sr-only"> (Google Maps, neues Fenster)</span>
            </a>
          </div>

          <div className="mt-8 aspect-[4/3] overflow-hidden rounded-xl bg-hall-raised md:aspect-[16/7]">
            <iframe
              src={MAP_EMBED_URL}
              className="block h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Karte: ${EVENT.venue}`}
            />
          </div>
        </div>
      </section>

      <section id="uebernachten" aria-labelledby="uebernachten-titel" className="section bg-hall-surface">
        <div className="container-content">
          <h2 id="uebernachten-titel" className="heading-section">Übernachten</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted">
            Du kommst an beiden Abenden? Viele Besucher mit Kombiticket haben nach Übernachtungsmöglichkeiten gefragt.
            Hier einige Vorschläge in der Nähe der Stadthalle.
          </p>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {ACCOMMODATIONS.map(({ name, place, way, url }) => (
              <li key={name} className="flex flex-col border-t border-hall-line pt-6">
                <h3 className="font-display text-xl font-black uppercase leading-tight tracking-[-0.02em]">{name}</h3>
                <p className="mt-2 text-sm text-ink-muted">{place}</p>
                <p className="mt-5 flex-1 font-semibold">{way}</p>
                <a href={url} target="_blank" rel="noopener noreferrer" className="link group mt-6 self-start">
                  Zur Website
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="sr-only"> von {name} (neues Fenster)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default Anreise;
