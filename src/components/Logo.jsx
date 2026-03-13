export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polyline points="2,2 22,2 40,42 58,2 78,2 40,68 2,2" fill="none" stroke="#c0392b" strokeWidth="2.8" strokeLinejoin="miter" strokeLinecap="round"/>
      <polyline points="18,2 30,2 40,28 50,2 62,2 40,48 18,2" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinejoin="miter" strokeLinecap="round"/>
      <polyline points="28,14 34,14 40,26 46,14 52,14 40,38 28,14" fill="none" stroke="#c0392b" strokeWidth="1.5" strokeLinejoin="miter" strokeLinecap="round"/>
    </svg>
  );
}
