# Forever Countdown ♥

A romantic countdown to 1 Jan 2027 (00:00) → "Come in" button → 3·2·1 with sound → full-screen landscape video → French message.

## Run
```bash
npm install
npm run dev        # opens on your network too, so you can test on your phone
```
Add `?test` to the URL (e.g. `http://localhost:5173/?test`) to jump straight to the "Come in" button.

## Your video
Copy it to `public/video/our-video.mp4` (H.264/AAC mp4).

## Personalise
Everything (her name, date, texts, French message, video path) is in `src/config.js`.

## Deploy
```bash
npm run build      # output in /dist, upload to Netlify, Vercel, GitHub Pages…
```
Note: fullscreen + sound start only after she taps "Come in" (browsers require a tap).
On iPhone, the video opens in the native full-screen player, which rotates by itself.
