import { useState } from "react";
import PageBanner from "../components/ui/PageBanner.jsx";
import Lightbox from "../components/ui/Lightbox.jsx";
import { menu, menuPages } from "../data/menu.js";

export default function Menu() {
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState(null);
  const section = menu[active];

  return (
    <>
      <PageBanner title="Menu" subtitle="Choose your secret" />
      <section className="section">
        <div className="container">
          <div className="tabs">
            {menu.map((s, i) => (
              <button key={s.title} className={`tab ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}>{s.title}</button>
            ))}
          </div>

          <div className="menu-board">
            <h2>{section.title}</h2>
            {section.note && <p className="menu-note">{section.note}</p>}
            <ul className="menu-list">
              {section.items.map(([name, price, badge, own]) => {
                const mark = own || section.mark;
                return (
                  <li key={name}>
                    <div className="menu-line">
                      <span className="menu-name">
                        {mark && <i className={`mark ${mark === "veg" ? "veg" : ""}`}
                          title={mark === "veg" ? "Veg" : "Non-veg"} />}
                        {name}
                      </span>
                      <span className="leader" />
                      <strong>₹{price}</strong>
                    </div>
                    {badge && <span className="badge">{badge}</span>}
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="center">Please tell us about any allergies.</p>
          <div className="actions" style={{ justifyContent: "center" }}>
            <button className="btn outline" onClick={() => setIndex(0)}>View Original Menu</button>
          </div>
        </div>
      </section>
      <Lightbox images={menuPages} index={index} setIndex={setIndex} />
    </>
  );
}