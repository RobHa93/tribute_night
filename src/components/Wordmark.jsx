// Wortmarke: Archivo Black kursiv, eng gesetzt; "Night" in Amber. Kursiv gibt Vorwärtsdrang, bleibt aber klein gut lesbar.
const Wordmark = ({ className = '' }) => (
  <span className={`font-display font-black uppercase italic leading-none tracking-[-0.045em] ${className}`}>
    Tribute<span className="ml-[0.16em] text-accent">Night</span>
  </span>
);

export default Wordmark;
