import { Link } from 'react-router-dom';
import { NIGHTS, artistsOfNight } from '../../data/event';
import TicketLink from '../TicketLink';
import { ArrowRightIcon } from '../icons';

// Ein Abend als offene Liste: Trennlinie oben statt Kasten, grosse Fotos, ruhige Zusatzinfos
const NightPanel = ({ night }) => (
  <article aria-labelledby={`abend-${night.id}`} className="flex flex-col border-t border-hall-line pt-8">
    <header>
      <h3 id={`abend-${night.id}`} className="font-display text-3xl font-black uppercase md:text-4xl">
        {night.day} <span className="font-light text-accent tabular-nums">{night.date}</span>
      </h3>
      <p className="meta mt-2">Apéro ab {night.apero}, Türöffnung {night.doors}, Start {night.start}</p>
    </header>

    <ul className="mt-8 flex-1 space-y-6">
      {artistsOfNight(night).map((artist) => (
        <li key={artist.slug}>
          <Link to={`/kuenstler#${artist.slug}`} className="group flex items-center gap-5 md:gap-6">
            <span className="block aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-lg bg-hall-raised sm:w-36 md:w-44">
              <img
                src={artist.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 ease-out-expo group-hover:scale-105"
                style={{ objectPosition: artist.imagePosition }}
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-[clamp(1.375rem,2.4vw,2rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] transition-colors duration-200 group-hover:text-accent">
                {artist.tributeTo}
              </span>
              <span className="mt-1.5 block text-sm text-ink-muted">Tribute-Band: {artist.name}</span>
            </span>
            <ArrowRightIcon className="h-5 w-5 shrink-0 text-ink-subtle transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-accent" />
          </Link>
        </li>
      ))}
    </ul>

    <TicketLink href={night.ticketUrl} label={`Tickets für ${night.day}`} className="mt-10 self-start" />
  </article>
);

const Programm = () => (
  <section id="programm" aria-labelledby="programm-titel" className="section">
    <div className="container-content">
      <div className="max-w-2xl">
        <h2 id="programm-titel" className="heading-section">Programm</h2>
        <p className="mt-4 text-lg text-ink-muted">
          Zum Jubiläum: zwei Abende, vier Tribute-Bands und eine Halle voller Livemusik, von Rock-Hymnen bis zu
          Pop-Klassikern. Damit mehr Zeit für Musik bleibt, starten die Shows dieses Jahr etwas früher.
        </p>
      </div>

      <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-16">
        {NIGHTS.map((night) => (
          <NightPanel key={night.id} night={night} />
        ))}
      </div>
    </div>
  </section>
);

export default Programm;
