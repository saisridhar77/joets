"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import Wave from "./Wave";
import { rooms, images } from "@/lib/content";
import { waLink } from "@/lib/wa";

export default function Stay() {
  return (
    <section id="stay" className="stay">
      <Wave pos="top" color="var(--paper)" variant={1} />
      <div className="stay-inner">
        <Reveal className="stay-head">
          <p className="eyebrow">Stay</p>
          <h2>Seven suites.<br /><em>Step out onto the sand.</em></h2>
          <p className="lead">{rooms.intro}</p>
        </Reveal>
        <div className="suites">
          {rooms.items.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.12} className={`suite-wrap s${i}`}>
              <motion.article className="suite" whileHover={{ y: -10, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
                <span className="num">0{i + 1}</span>
                <div className="suite-photo" style={{ backgroundImage: `url(${images[r.img]})` }}><span className="badge">{rooms.photoTag}</span></div>
                <div className="suite-body">
                  <h3>{r.name}</h3>
                  <p>{r.blurb}</p>
                  <ul className="chips">{r.tags.map((t) => (<li key={t}>{t}</li>))}</ul>
                  <a className="ink-link" href={waLink(`Hi Joet's! I'm interested in the suites. Dates: ___ Guests: ___`)} target="_blank" rel="noreferrer">{rooms.priceNote}<b>→</b></a>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
      <Wave pos="bottom" color="var(--paper)" />
    </section>
  );
}
