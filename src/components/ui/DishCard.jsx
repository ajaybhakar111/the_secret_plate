import { Link } from "react-router";

export default function DishCard({ dish }) {
  return (
    <Link to="/signatures" className="card">
      <img src={dish.image} alt={dish.name} loading="lazy" />
      <div className="card-body">
        <h3>{dish.name}</h3>
        <p>{dish.text}</p>
      </div>
    </Link>
  );
}