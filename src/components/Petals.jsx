import { useMemo } from "react";

// Slow drifting cream petals and tiny hearts in the background.
export default function Petals({ count = 26 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 8 + Math.random() * 16,
        dur: 14 + Math.random() * 16,
        delay: -Math.random() * 30,
        sway: 20 + Math.random() * 60,
        heart: i % 5 === 0,
        opacity: 0.18 + Math.random() * 0.4,
      })),
    [count]
  );

  return (
    <div className="petals" aria-hidden="true">
      {items.map((p) => (
        <span
          key={p.id}
          className={p.heart ? "petal heart-bit" : "petal"}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * (p.heart ? 1 : 1.4),
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            "--sway": `${p.sway}px`,
            "--o": p.opacity,
          }}
        >
          {p.heart ? "♥" : ""}
        </span>
      ))}
    </div>
  );
}
