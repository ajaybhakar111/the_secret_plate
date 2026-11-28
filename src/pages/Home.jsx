import Hero from "../components/home/Hero.jsx";
import Welcome from "../components/home/Welcome.jsx";
import SignatureDishes from "../components/home/SignatureDishes.jsx";
import Ambience from "../components/home/Ambience.jsx";
import Reviews from "../components/home/Reviews.jsx";
import CtaBanner from "../components/home/CtaBanner.jsx";
import BranchCard from "../components/ui/BranchCard.jsx";
import SectionTitle from "../components/ui/SectionTitle.jsx";
import { site } from "../data/site.js";

export default function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <SignatureDishes />
      <Ambience />
      <Reviews />
      <section className="section soft">
        <div className="container">
          <SectionTitle>Visit Us</SectionTitle>
          <div className="grid">
            {site.branches.map((b) => <BranchCard key={b.name} branch={b} />)}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}