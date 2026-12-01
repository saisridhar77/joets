const P = {
  snow: "M12 2v20M4 6l16 12M20 6L4 18",
  sofa: "M4 12V9a3 3 0 013-3h10a3 3 0 013 3v3M3 12h18v5H3zM6 17v2M18 17v2",
  bath: "M4 12h16v3a4 4 0 01-4 4H8a4 4 0 01-4-4zM6 12V6a2 2 0 014 0",
  tv: "M3 6h18v12H3zM8 21h8",
  mini: "M6 3h12v18H6zM6 10h12M9 6v1M9 13v3",
  tea: "M5 9h11v5a4 4 0 01-4 4H9a4 4 0 01-4-4zM16 10h2a2 2 0 010 4h-2M8 3v3M12 3v3",
  wave: "M2 14c3-4 5-4 8 0s5 4 8 0 3-3 4-2M2 19c3-4 5-4 8 0s5 4 8 0 3-3 4-2M12 3a4 4 0 100 0",
  glass: "M6 3h12l-6 9zM12 12v8M8 20h8",
};
export default function Icon({ name }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={P[name]} />
    </svg>
  );
}
