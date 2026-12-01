"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import Polaroid from "./Polaroid";
import { amenities, images } from "@/lib/content";

const list = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const row = { hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };

export default function Features() {
  return (
    <section id="features" className="features">
      <div className="feat-grid">
        <Reveal className="feat-head">
          <p className="eyebrow ink">Amenities</p>
          <h2>What&apos;s in <em>every</em> room</h2>
          <p className="hand hand-note">all 7 of them</p>
          <Polaroid src={images.joetsRestaurant} caption="Sea view from the restaurant" rot={-5} className="feat-pol" />
        </Reveal>
        <motion.ul className="ticket" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
          {amenities.map((a) => (
            <motion.li key={a.title} variants={row}>
              <svg className="check" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="10" /><path d="M7 12.5l3.2 3.2L17 8.8" /></svg>
              <b>{a.title}</b>
              <i className="leader" />
              <span>{a.text}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
