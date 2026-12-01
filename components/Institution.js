"use client";
import Reveal from "./Reveal";
import { institution as c } from "@/lib/content";

export default function Institution() {
  return (
    <section className="institution">
      <div className="inst-grid">
        <Reveal className="inst-quote">
          <p className="eyebrow ink">{c.eyebrow}</p>
          <span className="qmark" aria-hidden>“</span>
          <blockquote>{c.quote}</blockquote>
          <p className="hand quote-src">{c.quoteSource}</p>
        </Reveal>
        <Reveal className="inst-story" delay={0.15}>
          <div className="ribbon">{c.storyTag}</div>
          <p>{c.story}</p>
          <ul className="inst-stats">
            {c.stats.map((s) => (
              <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
