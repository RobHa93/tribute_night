import hallImage from '../../assets/img/web/halle-buehne-orange.webp';
import { HeroText, ScrollCue } from './HeroContent';

const Hero = () => (
  <header className="relative isolate flex min-h-svh items-end overflow-hidden">
    <img
      src={hallImage}
      alt="Publikum als Silhouetten vor der orange beleuchteten Bühne in der Stadthalle Laufenburg"
      className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
    />
    {/* Dunkel nur unten (Übergang zur Seite) und links hinter dem Text; die Bühne bleibt hell und kontrastreich.
        Auf dem Handy läuft der Text über die ganze Breite, darum dort zusätzlich leicht abdunkeln. */}
    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-hall via-hall/40 via-30% to-hall/10" />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-hall/85 via-hall/45 to-transparent md:from-hall/75 md:via-hall/20" />
    <div className="absolute inset-0 -z-10 bg-hall/30 md:hidden" />

    <HeroText />
    <ScrollCue />
  </header>
);

export default Hero;
