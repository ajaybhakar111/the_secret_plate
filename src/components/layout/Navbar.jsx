import { useState } from "react";
import { Link, NavLink } from "react-router";
import { site } from "../../data/site.js";

const links = [["/", "Home"], ["/story", "Our Story"], ["/signatures", "Signatures"], ["/menu", "Menu"], ["/gallery", "Gallery"], ["/visit", "Visit"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container">
        <Link to="/" className="brand" onClick={close}>
          <img src="/gallery/logo.webp" alt="" />
          {site.name}
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>Menu</button>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={close}>{label}</NavLink>
          ))}
          <Link to="/visit" className="btn" onClick={close}>Reserve</Link>
        </nav>
      </div>
    </header>
  );
}