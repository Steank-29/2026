import { useEffect, useState } from "react";
import { CONFIG } from "./config.js";
import { useCountdown } from "./hooks/useCountdown.js";
import { unlockAudio } from "./utils/sound.js";
import { enterFullscreen, leaveFullscreen } from "./utils/screen.js";
import Petals from "./components/Petals.jsx";
import CountdownScreen from "./components/CountdownScreen.jsx";
import ReadyScreen from "./components/ReadyScreen.jsx";
import BeatScreen from "./components/BeatScreen.jsx";
import VideoScreen from "./components/VideoScreen.jsx";
import FinaleScreen from "./components/FinaleScreen.jsx";

// Open the site with ?test to jump straight to the "Come in" button.
const TEST = new URLSearchParams(window.location.search).has("test");

export default function App() {
  const t = useCountdown(CONFIG.targetDate);
  const [stage, setStage] = useState(TEST ? "ready" : "countdown");

  useEffect(() => {
    if (t.done && stage === "countdown") setStage("ready");
  }, [t.done, stage]);

  const enter = async () => {
    unlockAudio();           // sound needs a tap to start
    setStage("beat");
    await enterFullscreen(); // fullscreen + landscape, triggered by her tap
  };

  const finish = async () => {
    await leaveFullscreen();
    setStage("end");
  };

  const replay = () => setStage("ready");

  return (
    <main className={`app stage-${stage}`}>
      {stage !== "video" && <Petals />}
      {stage === "countdown" && <CountdownScreen t={t} />}
      {stage === "ready" && <ReadyScreen onEnter={enter} />}
      {stage === "beat" && <BeatScreen onDone={() => setStage("video")} />}
      {stage === "video" && <VideoScreen onEnd={finish} />}
      {stage === "end" && <FinaleScreen onReplay={replay} />}
    </main>
  );
}
