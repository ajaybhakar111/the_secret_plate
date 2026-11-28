import Reveal from "../ui/Reveal.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";

export default function Ambience() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle>The Ambience</SectionTitle>
        <Reveal>
          <div className="grid arches">
            {["interior", "int2", "hotel"].map((name) => (
              <img key={name} src={`/gallery/${name}.webp`} alt="The Secret Plate" loading="lazy" />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}