"use client";
import Reveal from "./Reveal";
import { dining, images } from "@/lib/content";

export default function Dining() {
  return (
    <section id="dining" className="dining" style={{ backgroundImage: `linear-gradient(180deg, rgba(11,42,51,.82), rgba(11,42,51,.7)), url(${images.joetsRestaurant})` }}>
      <Reveal className="dining-inner">
        <p className="eyebrow">Eat &amp; drink</p>
        <h2>{dining.title}</h2>
        <p className="lead light">{dining.text}</p>
        <p className="hours"><span>{dining.hoursLabel}</span> {dining.hours}</p>
      </Reveal>
    </section>
  );
}
