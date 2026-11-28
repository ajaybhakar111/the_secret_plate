import PageBanner from "../components/ui/PageBanner.jsx";
import BranchCard from "../components/ui/BranchCard.jsx";
import SectionTitle from "../components/ui/SectionTitle.jsx";
import { site } from "../data/site.js";
import { waLink } from "../utils/whatsapp.js";

export default function Visit() {
  const today = new Date().toLocaleDateString("en-CA");

  function handleSubmit(e) {
    e.preventDefault();
    if (!site.whatsapp) {
      alert("Online booking isn't set up yet. Please call the restaurant.");
      return;
    }
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const message = `Table request
Name: ${d.name}
Phone: ${d.phone}
Branch: ${d.branch}
Date: ${d.date}
Time: ${d.time}
Guests: ${d.guests}
Occasion: ${d.occasion || "-"}`;
    window.open(waLink(message), "_blank", "noopener");
  }

  return (
    <>
      <PageBanner title="Reserve and Visit" subtitle="Your table is waiting" />
      <section className="section">
        <div className="container">
          <form className="form" onSubmit={handleSubmit}>
            <label>Name<input name="name" required /></label>
            <label>Phone<input name="phone" type="tel" required /></label>
            <label>Branch
              <select name="branch">
                {site.branches.map((b) => <option key={b.name}>{b.name}</option>)}
              </select>
            </label>
            <label>Date<input name="date" type="date" min={today} required /></label>
            <label>Time<input name="time" type="time" required /></label>
            <label>Guests<input name="guests" type="number" min="1" defaultValue="2" required /></label>
            <label className="full">Occasion (optional)<input name="occasion" /></label>
            <button className="btn full" type="submit">Send on WhatsApp</button>
            <p className="full center">Your booking is confirmed only when our team replies.</p>
          </form>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <SectionTitle>Our Branches</SectionTitle>
          <div className="grid">
            {site.branches.map((b) => <BranchCard key={b.name} branch={b} showMap />)}
          </div>
        </div>
      </section>
    </>
  );
}