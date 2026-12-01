"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { business, mapNote } from "@/lib/content";

function Palm({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className="palm">
      <path d="M0,0 C2,-20 -2,-36 2,-52" className="trunk" />
      <path d="M2,-52 C-14,-62 -28,-56 -34,-46 M2,-52 C14,-64 30,-58 36,-46 M2,-52 C-6,-70 6,-76 12,-68 M2,-52 C-18,-52 -26,-40 -24,-34 M2,-52 C20,-52 28,-40 26,-34" className="frond" />
    </g>
  );
}

export default function Find() {
  const q = encodeURIComponent(business.mapQuery);
  return (
    <section id="find" className="find">
      <Reveal className="find-head">
        <p className="eyebrow ink">Find us</p>
        <h2>Bogmalo Beach, <em>Goa</em></h2>
      </Reveal>
      <div className="find-grid">
        <Reveal className="map-wrap">
          <figure className="sketch">
            <svg viewBox="0 0 600 440" role="img" aria-label="Hand-drawn sketch map of Bogmalo Beach">
              <rect width="600" height="440" className="m-land" />
              <path d="M0,0 L250,0 C300,60 210,110 270,170 C330,230 250,290 300,350 C330,390 300,420 320,440 L0,440 Z" className="m-sea" />
              <path d="M250,0 C300,60 210,110 270,170 C330,230 250,290 300,350 C330,390 300,420 320,440" className="m-shore" />
              <path d="M268,0 C318,60 228,110 288,170 C348,230 268,290 318,350 C348,390 318,420 338,440" className="m-sand" />
              {[0, 1, 2, 3].map((i) => (<path key={i} d={`M${40 + i * 44},${90 + i * 70} q14,-12 28,0 t28,0`} className="m-wavy" />))}
              <motion.path d="M590,40 C500,60 480,150 420,190 C380,215 360,250 330,262" className="m-road" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: "easeInOut" }} />
              <Palm x={430} y={120} s={0.8} /><Palm x={470} y={330} s={0.9} /><Palm x={380} y={380} s={0.7} /><Palm x={520} y={230} s={0.75} />
              <g transform="translate(332 262)">
                <motion.g initial={{ y: -30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.6, type: "spring", stiffness: 200, damping: 12 }}>
                  <path d="M0,0 C-16,-22 -20,-30 -20,-40 a20,20 0 1,1 40,0 c0,10 -4,18 -20,40z" className="m-pin" />
                  <circle cx="0" cy="-40" r="7" fill="#fbf3e2" />
                </motion.g>
              </g>
              <text x="60" y="60" className="m-label big">Arabian Sea</text>
              <text x="410" y="420" className="m-label">Bogmalo Beach</text>
              <text x="352" y="288" className="m-label pin-l">Joet&apos;s</text>
              <text x="470" y="30" className="m-label small">to Vasco da Gama</text>
            </svg>
            <figcaption className="hand">{mapNote}</figcaption>
          </figure>
        </Reveal>
        <Reveal className="card-wrap" delay={0.15}>
          <div className="postcard">
            <div className="pc-stamp" aria-hidden>Goa</div>
            <h3>{business.name} Guest House</h3>
            <p className="addr">{business.address}</p>
            <dl>
              <dt>Phone</dt><dd><a href={`tel:${business.phone.replace(/\s/g, "")}`}>{business.phone}</a></dd>
              <dt>Email</dt><dd>{business.email}</dd>
              <dt>Working hours</dt><dd>{business.hours}</dd>
            </dl>
            <a className="btn btn-dark" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer"><span>Get directions</span></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
