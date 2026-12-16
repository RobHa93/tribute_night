import { ARTISTS, EVENT } from '../../data/event';
import DotList from '../DotList';
import TicketLink from '../TicketLink';
import Countdown from './Countdown';
import { ArrowRightIcon, ChevronDownIcon } from '../icons';

const tributeNames = ARTISTS.map((artist) => artist.tributeTo);

// Titel, Datum, Bands, Buttons und Countdown; gemeinsam für den normalen und den kinematischen Hero
export const HeroText = () => (
  <div className="container-hero flex flex-col gap-10 pb-20 pt-32 md:pb-24 lg:flex-row lg:items-end lg:justify-between">
    <div>
      <p className="animate-rise-in text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm sm:tracking-[0.28em]">
        10 Jahre <span aria-hidden="true">·</span> {EVENT.venue}
      </p>

      {/* Tribute massiv, Night nur als Umriss: die Identität des Heros */}
      <h1 className="mt-4 animate-rise-in font-display text-[clamp(3.5rem,10vw,7.5rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] [font-stretch:104%]">
        <span className="block text-ink">Tribute</span>
        <span className="text-outline block">Night</span>
        <span className="sr-only"> Laufenburg, {EVENT.dateLabel}</span>
      </h1>

      <p
        className="mt-7 animate-rise-in font-display text-[clamp(1.375rem,3vw,2.25rem)] font-extrabold uppercase leading-none tracking-[-0.02em] tabular-nums [animation-delay:120ms]"
        aria-hidden="true"
      >
        {EVENT.dateLabel.replace('–', ' – ')}
      </p>

      <DotList
        items={tributeNames}
        label="Tributes an"
        className="mt-4 animate-rise-in text-ink-muted [animation-delay:180ms]"
      />

      <div className="mt-9 flex animate-rise-in flex-wrap gap-3 [animation-delay:240ms] sm:gap-4">
        <TicketLink />
        <a href="#programm" className="btn-pill-secondary">
          Line-up ansehen
          <ArrowRightIcon />
        </a>
      </div>
    </div>

    <Countdown target={EVENT.startsAt} className="hidden animate-rise-in [animation-delay:360ms] lg:block" />
  </div>
);

// Zeigt, dass unter dem Hero noch Inhalt kommt; führt zum Programm
export const ScrollCue = ({ className = '' }) => (
  <a
    href="#programm"
    aria-label="Weiter zum Programm"
    className={`absolute inset-x-0 bottom-4 mx-auto flex h-11 w-11 animate-nudge items-center justify-center text-ink-muted transition-colors hover:text-accent md:bottom-6 ${className}`}
  >
    <ChevronDownIcon className="h-7 w-7" strokeWidth={2} />
  </a>
);
