import { Link } from "react-router";
import { waLink } from "../../utils/whatsapp.js";

export default function MobileBar() {
  return (
    <nav className="mobile-bar">
      <Link to="/visit">Call</Link>
      <a href={waLink()} target="_blank" rel="noreferrer">WhatsApp</a>
      <Link to="/menu">Menu</Link>
      <Link to="/visit">Directions</Link>
    </nav>
  );
}