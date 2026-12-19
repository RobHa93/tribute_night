import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import SponsorCard from '../components/SponsorCard';
import { SPONSORS, SPONSOR_GROUPS } from '../data/event';
import { usePageTitle } from '../hooks/usePageTitle';
import heroImage from '../assets/img/web/buehne-rot.webp';

const IBAN = 'CH09 0076 1642 4020 2200 1';

const Sponsoren = () => {
  usePageTitle('Gönner & Sponsoren');
  const [copyStatus, setCopyStatus] = useState('');

  const copyIban = async () => {
    try {
      await navigator.clipboard.writeText(IBAN.replaceAll(' ', ''));
      setCopyStatus('IBAN kopiert');
    } catch {
      setCopyStatus('Kopieren nicht möglich, bitte von Hand übernehmen');
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Gönner & Sponsoren"
        lines={['Ohne euch', 'keine Tribute Night.']}
        tagline={['Gönner werden', 'Sponsoring']}
        image={heroImage}
        imageAlt="Band unter roten Scheinwerfern"
        imagePosition="center 62%"
      />

      <section aria-labelledby="goenner-titel" className="section">
        <div className="container-content grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="goenner-titel" className="heading-section">Werde Gönner</h2>
            <p className="mt-5 text-lg text-ink-muted">
              Mit deinem finanziellen Beitrag hilfst du, unseren Event erfolgreich zu gestalten.
            </p>
            <p className="mt-4 text-ink-muted">
              <strong className="text-ink">Dankeschön:</strong> Für jede Spende ab CHF 100.00 erhältst du ein
              Eintrittsticket, wahlweise für Freitag oder Samstag (je nach Verfügbarkeit).
            </p>
          </div>

          <div className="panel">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Einzahlung</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-4">
              <p className="font-display text-xl font-black tracking-[-0.01em] tabular-nums sm:whitespace-nowrap md:text-2xl">{IBAN}</p>
              <button type="button" onClick={copyIban} className="btn-pill-secondary h-10 px-5 text-sm md:h-10 md:px-5">
                IBAN kopieren
              </button>
            </div>
            <p role="status" className="mt-2 min-h-[1.5em] text-sm text-ink-subtle">{copyStatus}</p>

            <h3 className="mt-8 border-t border-hall-line pt-8 font-display text-xl font-black uppercase tracking-[-0.02em]">So funktioniert’s</h3>
            <ol className="mt-4 space-y-4">
              <li className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent text-sm font-bold text-accent">1</span>
                <p className="text-ink-muted">
                  Trage unter <Link to="/kontakt" className="link">Kontakt</Link> deinen Namen sowie den gespendeten
                  Betrag ein, damit wir dich auf unserer Gönnerliste aufführen können.
                </p>
              </li>
              <li className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent text-sm font-bold text-accent">2</span>
                <p className="text-ink-muted">
                  Bei Spenden ab CHF 100.00: Gib zusätzlich den gewünschten Veranstaltungstag für dein Eintrittsticket
                  an. Dieses senden wir dir kostenlos per Post zu.
                </p>
              </li>
            </ol>
            <p className="mt-8 font-semibold">Vielen Dank für deine Unterstützung!</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="sponsoren-titel" className="section bg-hall-surface">
        <div className="container-content max-w-[88rem]">
          <h2 id="sponsoren-titel" className="heading-section">Unsere Sponsoren</h2>
          {SPONSORS.length > 0 ? (
            <div className="mt-12 space-y-16">
              {SPONSOR_GROUPS.map(({ kategorie, title }) => {
                const items = SPONSORS.filter((sponsor) => sponsor.kategorie === kategorie);
                if (items.length === 0) return null;
                return (
                  <div key={kategorie}>
                    <h3 className="font-display text-xl font-black uppercase tracking-[-0.02em]">{title}</h3>
                    <ul className="mt-6 grid auto-rows-fr grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                      {items.map((sponsor) => (
                        <li key={sponsor.id}>
                          <SponsorCard {...sponsor} />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="mt-5 max-w-2xl text-lg text-ink-muted">
              Unsere Sponsoren stellen wir hier bald vor. Interesse an einem Sponsoring?{' '}
              <Link to="/kontakt" className="link">Melde dich bei uns</Link>
            </p>
          )}
        </div>
      </section>
    </>
  );
};

export default Sponsoren;
