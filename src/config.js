// ✦ Everything you may want to personalise lives here ✦
export const CONFIG = {
  herName: "Yasmounty",

  // Midnight at the end of 31/12/2026 = 00:00 on 1 Jan 2027, in the device's local time.
  targetDate: new Date(2027, 0, 1, 0, 0, 0),

  // Your video: drop it in /public/video/ with this name.
  videoSrc: `${import.meta.env.BASE_URL}video/our-video.mp4`,

  texts: {
  title: "Jusqu’à ce que notre nouvelle année commence",
  subtitle: "Chaque seconde me rapproche d’une année avec toi",
  ready: "C’est le moment, mon amour",
  button: "Entre",
  finalFrench: "Choisis un jour, et laisse-moi m’occuper du reste.",
  signature: "À toi, toujours",
},
};
