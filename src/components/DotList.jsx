// Gesperrte Stichwortzeile mit orangen Punkten, z. B. Bands im Hero oder Themen einer Seite.
// Unter 380 px fallen die Punkte weg, damit beim Umbruch keiner am Zeilenanfang steht.
const DotList = ({ items, label, className = '' }) => (
  <ul
    aria-label={label}
    className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.78rem] font-semibold uppercase tracking-[0.03em] sm:gap-x-4 sm:text-sm sm:tracking-[0.2em] ${className}`}
  >
    {items.map((item, index) => (
      <li key={item} className="flex items-center gap-2 sm:gap-4">
        {index > 0 && <span className="h-1.5 w-1.5 rounded-full bg-accent max-[379px]:hidden" aria-hidden="true" />}
        {item}
      </li>
    ))}
  </ul>
);

export default DotList;
