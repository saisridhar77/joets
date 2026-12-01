"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import Icon from "./Icon";
import { amenities } from "@/lib/content";

const list = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };

export default function Amenities() {
  return (
    <section id="amenities" className="section tint">
      <Reveal className="head">
        <p className="eyebrow dark">Amenities</p>
        <h2>Room features</h2>
      </Reveal>
      <motion.div className="amen-grid" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
        {amenities.map((a) => (
          <motion.div key={a.title} className="amen" variants={item}>
            <div className="amen-ic"><Icon name={a.icon} /></div>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
