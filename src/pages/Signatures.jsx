import PageBanner from "../components/ui/PageBanner.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import { signatures } from "../data/dishes.js";
import { waLink } from "../utils/whatsapp.js";

export default function Signatures() {
  return (
    <>
      <PageBanner title="Signatures" subtitle="Made to be shared" />
      <section className="section">
        <div className="container">
          {signatures.map((d, i) => (
            <Reveal key={d.name}>
              <div className={`split ${i % 2 ? "reverse" : ""}`}>
                <img src={d.image} alt={d.name} loading="lazy" />
                <div>
                  <h2>{d.name}</h2>
                  <p>{d.text}</p>
                  {d.serves && <p>Serves {d.serves}</p>}
                  {d.branches && <p>Available at {d.branches.join(", ")}</p>}
                  <div className="actions">
                    <a className="btn" target="_blank" rel="noreferrer"
                      href={waLink(`Hi, I'd like to ask about the ${d.name}`)}>Ask on WhatsApp</a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}