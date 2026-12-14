import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config.js";
import { canFullscreen } from "../utils/screen.js";

export default function VideoScreen({ onEnd }) {
  const ref = useRef(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.play().catch(() => {});
  }, []);

  return (
    <section className="video-stage">
      {/* On iPhone (no Fullscreen API) we omit playsInline so iOS plays it full screen natively. */}
      <video
        ref={ref}
        src={CONFIG.videoSrc}
        autoPlay
        playsInline={canFullscreen()}
        controls={false}
        onEnded={onEnd}
        onError={() => setError(true)}
      />
      <div className="rotate-hint">
        <span className="rotate-icon" />
        <p>Turn your phone sideways, my love</p>
      </div>

      {error && (
        <div className="video-missing">
          <p>Video not found.</p>
          <p className="small">Add it as <code>public/video/our-video.mp4</code></p>
          <button className="ghost" onClick={onEnd}>Continue</button>
        </div>
      )}
    </section>
  );
}
