"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { rooms, images } from "@/lib/content";
import { waLink } from "@/lib/wa";

export default function Rooms() {
  return (
    <section id="suites" className="section">
      <Reveal className="head">
        <p className="eyebrow dark">Stay</p>
        <h2>{rooms.title}</h2>
        <p className="lead">{rooms.intro}</p>
      </Reveal>
      <div className="room-grid">
        {rooms.items.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.12}>
            <motion.article className="room" whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
              <div className={`art tone-${r.tone}`} style={r.img ? { backgroundImage: `url(${images[r.img]})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}><span className="art-tag">{rooms.photoTag}</span></div>
              <div className="room-body">
                <h3>{r.name}</h3>
                <p>{r.blurb}</p>
                <ul className="tags">{r.tags.map((t) => (<li key={t}>{t}</li>))}</ul>
                <a className="link" href={waLink(`Hi Joet's! I'm interested in the ${r.name}. Dates: ___ Guests: ___`)} target="_blank" rel="noreferrer">
                  {rooms.priceNote} →
                </a>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
