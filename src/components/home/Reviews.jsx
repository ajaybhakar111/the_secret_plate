import { site } from "../../data/site.js";
import SectionTitle from "../ui/SectionTitle.jsx";

export default function Reviews() {
  if (site.reviews.length === 0) return null;

  return (
    <section className="section soft">
      <div className="container">
        <SectionTitle>Guest Reviews</SectionTitle>
        <div className="grid">
          {site.reviews.map((r) => (
            <blockquote key={r.name} className="card card-body">
              <p>{r.text}</p>
              <strong>{r.name}</strong>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}