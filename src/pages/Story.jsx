import PageBanner from "../components/ui/PageBanner.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import CtaBanner from "../components/home/CtaBanner.jsx";

const blocks = [
  { title: "The idea", text: "At The Secret Plate, Indian favourites arrive with a modern twist, made for tables that like to share.", image: "/gallery/hotel.webp" },
  { title: "The food", text: "Seafood, kebabs and modern Indian plates, served generously.", image: "/gallery/d1.webp" },
  { title: "The space", text: "Green seating, rope lamps and florals set a warm, leafy mood.", image: "/gallery/int2.webp" },
];

export default function Story() {
  return (
    <>
      <PageBanner title="Our Story" subtitle="Familiar flavours, a new reveal" />
      <section className="section">
        <div className="container">
          {blocks.map((b, i) => (
            <Reveal key={b.title}>
              <div className={`split ${i % 2 ? "reverse" : ""}`}>
                <img src={b.image} alt={b.title} loading="lazy" />
                <div><h2>{b.title}</h2><p>{b.text}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}