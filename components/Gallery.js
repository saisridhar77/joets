"use client";
import Reveal from "./Reveal";
import Polaroid from "./Polaroid";
import { gallery, images } from "@/lib/content";

const rots = [-4, 3, -2, 5, -3];
export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <Reveal className="gal-head">
        <p className="eyebrow ink">Gallery</p>
        <h2>A few snaps from <em>Bogmalo</em></h2>
      </Reveal>
      <div className="pol-wall">
        {gallery.map((g, i) => (
          <Polaroid key={i} src={images[g.img]} caption={g.label} rot={rots[i % rots.length]} delay={(i % 3) * 0.1} className={`wall-${i}`} />
        ))}
      </div>
    </section>
  );
}
