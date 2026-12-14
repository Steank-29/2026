import HeartLine from "./HeartLine.jsx";
import { CONFIG } from "../config.js";

export default function FinaleScreen({ onReplay }) {
  const { texts } = CONFIG;
  const words = texts.finalFrench.split(" ");
  return (
    <section className="screen center finale">
      <HeartLine size={90} />
      <p className="french script" lang="fr">
        {texts.finalFrench}
      </p>
      <p className="signature" style={{ animationDelay: `${1.2 + words.length * 0.28}s` }}>
        {texts.signature}
      </p>
      <button className="replay" onClick={onReplay} aria-label="Watch again">↻</button>
    </section>
  );
}
