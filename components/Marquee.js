import { marquee } from "@/lib/content";

export default function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div className="marquee-row" key={k}>
            {row.map((w, i) => (<span key={i}>{w}<i>✺</i></span>))}
          </div>
        ))}
      </div>
    </div>
  );
}
