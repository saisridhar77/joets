"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { business, hero, facts, images } from "@/lib/content";
import { waLink } from "@/lib/wa";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const sunY = useTransform(scrollY, [0, 600], [0, 80]);
  return (
    <section id="top" className="hero">
      <motion.div className="hero-photo" style={{ y, backgroundImage: `url(${images.beachHero})` }} />
      <div className="hero-tint" />
      <motion.div className="hero-card" initial={{ opacity: 0, x: 60, rotate: 3 }} animate={{ opacity: 1, x: 0, rotate: 2 }} transition={{ duration: 1.2, delay: 0.6, ease }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images.joetsBuilding} alt="Joet's Guest House, Bogmalo Beach" />
      </motion.div>
      <div className="waves" aria-hidden>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="wave w1"><path d="M0,120 C240,40 480,200 720,120 C960,40 1200,200 1440,120 L1440,220 L0,220 Z" /></svg>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="wave w2"><path d="M0,140 C240,200 480,60 720,140 C960,200 1200,60 1440,140 L1440,220 L0,220 Z" /></svg>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="wave w3"><path d="M0,160 C300,110 500,210 760,160 C1000,110 1200,200 1440,160 L1440,220 L0,220 Z" /></svg>
      </div>
      <div className="hero-inner">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease }}>
          {hero.eyebrow}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.35, ease }}>
          {hero.headline}
        </motion.h1>
        <motion.p className="hero-sub" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.55, ease }}>
          {hero.sub}
        </motion.p>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.75, ease }}>
          <a className="btn" href={waLink()} target="_blank" rel="noreferrer">Book on WhatsApp</a>
          <a className="btn btn-ghost" href="#suites">See the suites</a>
        </motion.div>
        <motion.div className="facts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}>
          {facts.map((f) => (
            <div key={f.label}><strong>{f.value}</strong><span>{f.label}</span></div>
          ))}
        </motion.div>
        <p className="hero-loc">{business.name} Guest House, Bar &amp; Restaurant</p>
      </div>
    </section>
  );
}
