"use client";
import { motion } from "framer-motion";

export default function Polaroid({ src, caption, rot = 0, tape = true, className = "", delay = 0, style }) {
  return (
    <motion.figure
      className={`polaroid ${className}`}
      style={style}
      initial={{ opacity: 0, y: 50, rotate: rot + 6 }}
      whileInView={{ opacity: 1, y: 0, rotate: rot }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: 0, scale: 1.05, zIndex: 20 }}
    >
      {tape && <span className="tape" aria-hidden />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={caption} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </motion.figure>
  );
}
