"use client";
import Reveal from "./Reveal";
import { reviews, images } from "@/lib/content";

export default function Reviews() {
  return (
    <section className="section reviews-bg" style={{ backgroundImage: `linear-gradient(180deg, rgba(11,42,51,.72), rgba(11,42,51,.8)), url(${images.beachReviews})` }}>
      <Reveal className="head">
        <p className="eyebrow">Reviews</p>
        <h2 className="on-dark">Guest reviews (placeholder)</h2>
      </Reveal>
      <div className="rev-grid">
        {reviews.map((r, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <blockquote className="rev">
              <div className="stars">{"★".repeat(r.stars)}</div>
              <p>{r.text}</p>
              <cite>{r.name}</cite>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
