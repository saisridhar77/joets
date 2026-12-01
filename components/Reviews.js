"use client";
import Reveal from "./Reveal";
import Wave from "./Wave";
import { reviews, images, guestbook } from "@/lib/content";

const tones = ["note-a", "note-b", "note-c"];
export default function Reviews() {
  return (
    <section className="reviews" style={{ backgroundImage: `linear-gradient(180deg, rgba(8,44,43,.78), rgba(8,44,43,.88)), url(${images.beachReviews})` }}>
      <Wave pos="top" color="var(--paper2)" />
      <div className="rev-inner">
        <Reveal className="rev-head">
          <p className="eyebrow">{guestbook.tag}</p>
          <p className="big-quote">{guestbook.big}</p>
        </Reveal>
        <div className="notes">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 0.12} className="note-wrap">
              <blockquote className={`note ${tones[i % 3]}`}>
                <span className="tape" aria-hidden />
                <div className="stars">{"★".repeat(r.stars)}</div>
                <p>{r.text}</p>
                <cite className="hand">{r.name}</cite>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
      <Wave pos="bottom" color="var(--paper)" />
    </section>
  );
}
