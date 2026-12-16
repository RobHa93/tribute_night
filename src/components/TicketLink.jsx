import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from './icons';

// Mit href: direkter Eventfrog-Link eines Abends. Ohne href: zur Ticket-Seite mit allen Optionen.
const TicketLink = ({ href, label = 'Tickets sichern', className = '' }) =>
  href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn-pill-primary ${className}`}>
      {label}
      <ArrowUpRightIcon />
      <span className="sr-only"> (Eventfrog, neues Fenster)</span>
    </a>
  ) : (
    <Link to="/tickets" className={`btn-pill-primary ${className}`}>
      {label}
      <ArrowUpRightIcon />
    </Link>
  );

export default TicketLink;
