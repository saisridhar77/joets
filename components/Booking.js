"use client";
import { motion } from "framer-motion";
import Wave from "./Wave";
import { cta } from "@/lib/content";
import { waLink } from "@/lib/wa";

export default function Booking() {
  return (
    <section id="book" className="book">
      <Wave pos="top" color="var(--paper)" variant={1} />
      <motion.div className="book-inner" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
        <p className="hand">sand&apos;s right outside</p>
        <h2>{cta.title}</h2>
        <p>{cta.text}</p>
        <motion.a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer" whileTap={{ scale: 0.97 }}><span>{cta.button}</span></motion.a>
      </motion.div>
    </section>
  );
}
