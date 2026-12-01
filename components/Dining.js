"use client";
import Reveal from "./Reveal";
import Wave from "./Wave";
import { dining, images, menuBoard } from "@/lib/content";

export default function Dining() {
  return (
    <section id="dining" className="dining" style={{ backgroundImage: `linear-gradient(100deg, rgba(8,44,43,.9), rgba(8,44,43,.45)), url(${images.joetsRestaurant})` }}>
      <Wave pos="top" color="var(--paper)" />
      <div className="dining-grid">
        <Reveal className="dining-text">
          <p className="eyebrow">{dining.kicker}</p>
          <h2>{dining.title}</h2>
          <p className="lead light">{dining.text}</p>
          <p className="hours"><span>{dining.hoursLabel}</span>{dining.hours}</p>
        </Reveal>
        <Reveal className="board-wrap" delay={0.15}>
          <div className="board">
            <div className="board-tag">{menuBoard.tag}</div>
            <h3>{menuBoard.title}</h3>
            {menuBoard.rows.map((r, i) => (
              <div className="board-row" key={i}><span>{r.item}</span><i /><span>{r.price}</span></div>
            ))}
          </div>
        </Reveal>
      </div>
      <Wave pos="bottom" color="var(--paper2)" variant={1} />
    </section>
  );
}
