import { Link } from "react-router";
import { site } from "../../data/site.js";

export default function Hero() {
  return (
    <section className="hero">
      <img src="/gallery/interior.webp" alt="" />
      <div className="container">
        <h1>Some secrets are meant to be shared.</h1>
        <p>{site.tagline}</p>
        <div className="actions">
          <Link to="/visit" className="btn">Reserve a Table</Link>
          <Link to="/menu" className="btn outline">View Menu</Link>
        </div>
      </div>
    </section>
  );
}