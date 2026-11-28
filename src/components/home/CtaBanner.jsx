import { Link } from "react-router";

export default function CtaBanner() {
  return (
    <section className="section dark center">
      <div className="container">
        <h2>Your table is waiting</h2>
        <div className="actions"><Link to="/visit" className="btn">Reserve a Table</Link></div>
      </div>
    </section>
  );
}