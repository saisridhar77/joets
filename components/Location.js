"use client";
import Reveal from "./Reveal";
import { business } from "@/lib/content";

export default function Location() {
  const q = encodeURIComponent(business.mapQuery);
  return (
    <section id="location" className="section">
      <Reveal className="head">
        <p className="eyebrow dark">Find us</p>
        <h2>Bogmalo Beach, Goa</h2>
      </Reveal>
      <div className="loc">
        <Reveal className="loc-card">
          <h3>{business.name} Guest House</h3>
          <p>{business.address}</p>
          <p><strong>Phone</strong><br /><a href={`tel:${business.phone.replace(/\s/g, "")}`}>{business.phone}</a></p>
          <p><strong>Working hours</strong><br />{business.hours}</p>
          <a className="btn btn-dark" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer">Get directions</a>
        </Reveal>
        <Reveal className="map" delay={0.1}>
          <iframe title="Map" loading="lazy" src={`https://www.google.com/maps?q=${q}&output=embed`} />
        </Reveal>
      </div>
    </section>
  );
}
