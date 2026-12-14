import HeartLine from "./HeartLine.jsx";
import { CONFIG } from "../config.js";

export default function ReadyScreen({ onEnter }) {
  const { texts, herName } = CONFIG;
  return (
    <section className="screen center">
      <HeartLine size={130} />
      <h1 className="script name">{herName}</h1>
      <p className="lead">{texts.ready}</p>
      <button className="enter" onClick={onEnter}>
        <span className="enter-ring" />
        <span className="enter-label">{texts.button}</span>
      </button>
    </section>
  );
}
