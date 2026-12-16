import { useEffect, useState } from 'react';

const UNITS = [
  { label: 'Tage', seconds: 86400 },
  { label: 'Std', seconds: 3600 },
  { label: 'Min', seconds: 60 },
  { label: 'Sek', seconds: 1 },
];

// Restzeit in Tage/Std/Min/Sek zerlegen; nach Eventbeginn alles 0
const remainingParts = (target, now) => {
  let rest = Math.max(0, Math.floor((target - now) / 1000));
  return UNITS.map(({ label, seconds }) => {
    const value = Math.floor(rest / seconds);
    rest -= value * seconds;
    return { label, value };
  });
};

const Countdown = ({ target, className = '' }) => {
  const targetTime = new Date(target).getTime();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (now >= targetTime) return null;
  const parts = remainingParts(targetTime, now);

  return (
    <div className={className}>
      <p className="text-right text-xs font-bold uppercase tracking-[0.25em] text-accent">Bis es losgeht</p>
      {/* Die Ziffern ändern sich jede Sekunde; Screenreader bekommen nur die Tage, einmal */}
      <p className="sr-only">Noch {parts[0].value} Tage bis zur Tribute Night</p>
      <ol className="mt-2 flex gap-2" aria-hidden="true">
        {parts.map(({ label, value }) => (
          <li key={label} className="w-16 rounded border border-ink/25 bg-hall/50 py-2 text-center backdrop-blur-sm">
            <span className="block font-display text-3xl font-extrabold leading-none text-accent tabular-nums">
              {String(value).padStart(label === 'Tage' ? 1 : 2, '0')}
            </span>
            <span className="mt-1 block text-[0.65rem] font-semibold uppercase tracking-wider text-ink-muted">{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Countdown;
