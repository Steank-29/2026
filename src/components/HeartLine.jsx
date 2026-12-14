// A single cream line that draws a heart, then keeps breathing.
export default function HeartLine({ size = 120 }) {
  return (
    <svg className="heartline" width={size} height={size} viewBox="0 0 100 90" aria-hidden="true">
      <path
        className="heartline-path"
        pathLength="1"
        d="M50 82 C20 58 6 40 6 25 C6 13 15 6 26 6 C36 6 45 12 50 21 C55 12 64 6 74 6 C85 6 94 13 94 25 C94 40 80 58 50 82 Z"
      />
    </svg>
  );
}
