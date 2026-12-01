"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { hero, facts, images } from "@/lib/content";
import { waLink } from "@/lib/wa";
import Wave from "./Wave";

const ease = [0.22, 1, 0.36, 1];
const up = (d) => ({ initial: { opacity: 0, y: 36 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: d, ease } });

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 140]);
  const r = useTransform(scrollY, [0, 700], [0, 40]);
  return (
    <section id="top" className="hero">
      <motion.div className="hero-photo" style={{ y, backgroundImage: `url(${images.beachHero})` }} />
      <div className="hero-tint" />
      <div className="hero-grid">
        <div className="hero-text">
          <motion.p className="eyebrow" {...up(0.2)}>{hero.eyebrow}</motion.p>
          <motion.h1 {...up(0.35)}>
            <span>Beach Front</span>
            <span className="h1-accent">Guest House</span>
          </motion.h1>
          <motion.p className="hero-sub" {...up(0.55)}>{hero.sub}</motion.p>
          <motion.div className="hero-cta" {...up(0.75)}>
            <a className="btn" href={waLink()} target="_blank" rel="noreferrer"><span>Book on WhatsApp</span></a>
            <a className="btn btn-line" href="#stay"><span>See the suites</span></a>
          </motion.div>
          <motion.ul className="facts" {...up(0.95)}>
            {facts.map((f) => (<li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>))}
          </motion.ul>
        </div>
        <div className="hero-art">
          <motion.figure className="polaroid hero-pol-a" initial={{ opacity: 0, y: 80, rotate: 12 }} animate={{ opacity: 1, y: 0, rotate: 4 }} transition={{ duration: 1.2, delay: 0.5, ease }} whileHover={{ rotate: 0, scale: 1.03 }}>
            <span className="tape" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.joetsBuilding} alt="Joet's Guest House at Bogmalo Beach" />
            <figcaption>Joet&apos;s, Bogmalo Beach</figcaption>
          </motion.figure>
          <motion.figure className="polaroid hero-pol-b" initial={{ opacity: 0, y: 80, rotate: -14 }} animate={{ opacity: 1, y: 0, rotate: -7 }} transition={{ duration: 1.2, delay: 0.8, ease }} whileHover={{ rotate: 0, scale: 1.05, zIndex: 20 }}>
            <span className="tape tape-r" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.joetsBeach} alt="The beach in front of Joet's" />
            <figcaption>Step out onto the sand</figcaption>
          </motion.figure>
          <motion.svg className="stamp" style={{ rotate: r }} viewBox="0 0 200 200" aria-hidden>
            <defs><path id="circ" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" /></defs>
            <circle cx="100" cy="100" r="96" className="stamp-ring" />
            <circle cx="100" cy="100" r="58" className="stamp-ring thin" />
            <text className="stamp-text"><textPath href="#circ" startOffset="0">GUEST HOUSE · BAR &amp; RESTAURANT · BOGMALO BEACH ·</textPath></text>
            <text x="100" y="112" textAnchor="middle" className="stamp-mid">Joet&apos;s</text>
          </motion.svg>
        </div>
      </div>
      <Wave pos="bottom" color="var(--paper)" />
    </section>
  );
}
