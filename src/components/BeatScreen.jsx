import { useEffect, useState } from "react";
import { playBeat, playGo } from "../utils/sound.js";

// 3 … 2 … 1 … then hands over to the video.
export default function BeatScreen({ onDone }) {
  const [n, setN] = useState(3);

  useEffect(() => {
    playBeat(3);
    const t1 = setTimeout(() => { setN(2); playBeat(2); }, 1100);
    const t2 = setTimeout(() => { setN(1); playBeat(1); }, 2200);
    const t3 = setTimeout(() => { playGo(); onDone(); }, 3300);
    return () => [t1, t2, t3].forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="screen center beat">
      <span className="beat-ring" key={`r${n}`} />
      <span className="beat-ring beat-ring-2" key={`q${n}`} />
      <span className="beat-num" key={n}>{n}</span>
    </section>
  );
}
