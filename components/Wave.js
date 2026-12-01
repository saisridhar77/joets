// Section edge. `color` is the colour of the NEIGHBOURING section it flows into.
export default function Wave({ pos = "bottom", color = "var(--paper)", variant = 0 }) {
  const paths = [
    "M0,50 C180,10 360,80 540,45 C720,10 900,80 1080,45 C1260,15 1350,40 1440,30 L1440,90 L0,90 Z",
    "M0,40 C200,85 380,0 620,40 C860,80 1000,10 1200,45 C1320,65 1400,40 1440,50 L1440,90 L0,90 Z",
  ];
  return (
    <svg className={`wave-edge wave-${pos}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden>
      <path d={paths[variant % 2]} fill={color} />
    </svg>
  );
}
