import { useEffect, useRef } from 'react';
import stageImage from '../../../assets/img/web/hero-buehne-leer.webp';
import crowdImage from '../../../assets/img/web/hero-publikum.webp';
import { HeroText, ScrollCue } from '../HeroContent';
import { BEAMS, CINEMATIC } from './animationConfig';
import './cinematicHero.css';

// Konfiguration als CSS-Variablen: die Bewegung selbst rechnet das CSS, React rendert beim Scrollen nicht neu
const CONFIG_VARS = {
  '--stage-zoom': CINEMATIC.stageZoom,
  '--crowd-zoom': CINEMATIC.crowdZoom,
  '--crowd-shift': `${CINEMATIC.crowdShift}%`,
  '--content-shift': `${CINEMATIC.contentShift}px`,
  '--blackout': CINEMATIC.blackout,
  '--beam-opacity': CINEMATIC.beamOpacity,
  '--swing': `${CINEMATIC.beamSwingDeg}deg`,
  '--fog-opacity': CINEMATIC.fogOpacity,
  '--fog-seconds': `${CINEMATIC.fogSeconds}s`,
  '--glow-seconds': `${CINEMATIC.glowSeconds}s`,
  '--mobile-intensity': CINEMATIC.mobileIntensity,
};

const layer = 'pointer-events-none absolute inset-0 -z-10';

const CinematicHero = () => {
  const heroRef = useRef(null);

  // Scroll-Fortschritt als --p setzen, höchstens einmal pro Frame; natives Scrollen bleibt unangetastet
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const hero = heroRef.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(Math.max(window.scrollY / hero.offsetHeight, 0), 1);
      hero.style.setProperty('--p', progress.toFixed(4));
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  return (
    <header ref={heroRef} style={CONFIG_VARS} className="ch-hero relative isolate flex min-h-svh items-end overflow-hidden bg-hall">
      {/* Ebenen von hinten nach vorne: Bühne, Licht, Nebel, Publikum, Nebel, Abdunklung */}
      <img
        src={stageImage}
        alt="Publikum als Silhouetten vor der orange beleuchteten Bühne in der Stadthalle Laufenburg"
        className={`ch-stage ${layer} h-full w-full object-cover object-center`}
      />
      <div className={`ch-glow ${layer}`} />
      <div className={`ch-beams ${layer}`} aria-hidden="true">
        {BEAMS.map(({ x, angle, seconds, delay }) => (
          <span
            key={x}
            className="ch-beam"
            style={{ '--x': `${x}%`, '--angle': `${angle}deg`, '--seconds': `${seconds}s`, '--delay': `${delay}s` }}
          />
        ))}
      </div>
      <div className={`${layer} overflow-hidden`} aria-hidden="true">
        <div className="ch-fog" />
      </div>
      <img src={crowdImage} alt="" className={`ch-crowd ${layer} h-full w-full object-cover object-center`} />
      <div className={`${layer} overflow-hidden`} aria-hidden="true">
        <div className="ch-fog ch-fog--front" />
      </div>

      {/* Lesbarkeit wie beim bisherigen Hero, dazu der Übergang ins Schwarz beim Wegscrollen */}
      <div className={`${layer} bg-gradient-to-t from-hall via-hall/30 via-30% to-hall/5`} />
      <div className={`${layer} bg-gradient-to-r from-hall/80 via-hall/40 to-transparent md:from-hall/70 md:via-hall/15`} />
      <div className={`${layer} bg-hall/30 md:hidden`} />
      <div className={`ch-blackout ${layer} bg-hall`} />

      <div className="ch-content w-full">
        <HeroText />
      </div>
      <ScrollCue className="ch-content" />
    </header>
  );
};

export default CinematicHero;
