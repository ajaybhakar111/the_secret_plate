import { useState } from "react";
import PageBanner from "../components/ui/PageBanner.jsx";
import Lightbox from "../components/ui/Lightbox.jsx";
import { photos } from "../data/gallery.js";
import { site } from "../data/site.js";

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState(null);
  const shown = filter === "All" ? photos : photos.filter((p) => p.type === filter);

  return (
    <>
      <PageBanner title="Gallery" subtitle="A look inside" />
      <section className="section">
        <div className="container">
          <div className="tabs">
            {["All", "Food", "Interiors", "Entrance"].map((f) => (
              <button key={f} className={`tab ${f === filter ? "active" : ""}`}
                onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="photos">
            {shown.map((p, i) => (
              <button key={p.src} onClick={() => setIndex(i)}>
                <img src={p.src} alt={p.alt} loading="lazy" />
              </button>
            ))}
          </div>
          {site.instagram && (
            <div className="center">
              <a className="btn" href={site.instagram} target="_blank" rel="noreferrer">Follow our table</a>
            </div>
          )}
        </div>
      </section>
      <Lightbox images={shown} index={index} setIndex={setIndex} />
    </>
  );
}