import HeartLine from "./HeartLine.jsx";
import { CONFIG } from "../config.js";

const pad = (n) => String(n).padStart(2, "0");

function Unit({ value, label }) {
  return (
    <div className="unit">
      <span key={value} className="unit-num">{pad(value)}</span>
      <span className="unit-label">{label}</span>
    </div>
  );
}

export default function CountdownScreen({ t }) {
  const { texts, herName } = CONFIG;
  return (
    <section className="screen center">
      <HeartLine size={130} />
      <h1 className="script name">{herName}</h1>
      <p className="lead">{texts.title}</p>

      <div className="units" role="timer" aria-live="off">
        <Unit value={t.days} label="days" />
        <i className="sep" />
        <Unit value={t.hours} label="hours" />
        <i className="sep" />
        <Unit value={t.minutes} label="minutes" />
        <i className="sep" />
        <Unit value={t.seconds} label="seconds" />
      </div>

      <p className="whisper">{texts.subtitle}</p>
    </section>
  );
}
