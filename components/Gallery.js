"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { gallery, images } from "@/lib/content";

export default function Gallery() {
  return (
    <section id="gallery" className="section">
      <Reveal className="head">
        <p className="eyebrow dark">Gallery</p>
        <h2>A little taste of Bogmalo</h2>
      </Reveal>
      <div className="gal">
        {gallery.map((g, i) => (
          <motion.figure
            key={i}
            className={`gal-item ${g.span}`}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.02 }}
          >
            {g.img || g.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={g.img ? images[g.img] : g.src} alt={g.label} loading="lazy" />
            ) : (
              <div className={`art tone-${g.tone}`} />
            )}
            <figcaption>{g.label}{g.img || g.src ? "" : " · placeholder"}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
