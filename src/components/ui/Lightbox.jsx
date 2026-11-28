import { useEffect } from "react";

export default function Lightbox({ images, index, setIndex }) {
  const open = index !== null;
  const move = (step) => setIndex((i) => (i + step + images.length) % images.length);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!open) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true">
      <button className="close" onClick={() => setIndex(null)}>Close</button>
      <button onClick={() => move(-1)} aria-label="Previous photo">‹</button>
      <img src={images[index].src} alt={images[index].alt} />
      <button onClick={() => move(1)} aria-label="Next photo">›</button>
    </div>
  );
}