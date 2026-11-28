import { Link } from "react-router";
import Reveal from "../ui/Reveal.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";

export default function Welcome() {
  return (
    <section className="section">
      <div className="container center">
        <Reveal>
          <SectionTitle>Welcome</SectionTitle>
          <p>Indian favourites with a modern twist, in a warm, leafy setting made for sharing.</p>
          <div className="actions"><Link to="/story" className="btn outline">Our Story</Link></div>
        </Reveal>
      </div>
    </section>
  );
}