import { site } from "../../data/site.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid">
          <div>
            <h3>{site.name}</h3>
            <p>{site.tagline}</p>
            {site.instagram && <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>}
          </div>
          {site.branches.map((b) => (
            <div key={b.name}>
              <h3>{b.name}</h3>
              <p>{b.address}</p>
              {b.hours && <p>{b.hours}</p>}
              {b.phone && <a href={`tel:${b.phone}`}>{b.phone}</a>}
            </div>
          ))}
        </div>
        <small>© {new Date().getFullYear()} {site.name}</small>
      </div>
    </footer>
  );
}