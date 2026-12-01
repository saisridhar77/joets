"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { business } from "@/lib/content";
import { waLink } from "@/lib/wa";

const links = [["Stay", "#stay"], ["Features", "#features"], ["Eat & drink", "#dining"], ["Gallery", "#gallery"], ["Find us", "#find"]];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 80);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <motion.header className={`nav ${solid ? "nav-solid" : ""}`} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <a href="#top" className="wordmark">
        <span>{business.name}</span>
        <small>Bogmalo · Goa</small>
      </a>
      <nav className="nav-links">
        {links.map(([l, h]) => (<a key={h} href={h}>{l}</a>))}
      </nav>
      <a className="stamp-btn" href={waLink()} target="_blank" rel="noreferrer">Book</a>
    </motion.header>
  );
}
