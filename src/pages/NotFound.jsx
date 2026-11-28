import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="section center">
      <div className="container">
        <h1>This secret isn't here</h1>
        <div className="actions"><Link to="/" className="btn">Back to Home</Link></div>
      </div>
    </section>
  );
}