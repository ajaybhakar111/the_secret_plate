import { signatures } from "../../data/dishes.js";
import DishCard from "../ui/DishCard.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";

export default function SignatureDishes() {
  return (
    <section className="section dark">
      <div className="container">
        <SectionTitle>Signature Dishes</SectionTitle>
        <Reveal>
          <div className="grid">
            {signatures.map((d) => <DishCard key={d.name} dish={d} />)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}