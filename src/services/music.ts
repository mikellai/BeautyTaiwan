import { useEffect } from "react";
// Original pentatonic tune, played locally on soft plucked sine voices.
const lead = [
  76, 79, 81, 0, 79, 76, 74, 0, 72, 74, 76, 79, 74, 0, 0, 0, 76, 79, 84, 0, 81,
  79, 76, 0, 74, 72, 69, 74, 72, 0, 0, 0,
];
const bass = [48, 55, 53, 55, 48, 57, 53, 48];
export function useMusic(enabled: boolean) {
  useEffect(() => {
    if (!enabled || !window.AudioContext) return;
    let audio: AudioContext | undefined, timer: number | undefined;
    function play() {
      if (document.hidden) return;
      try {
        if (!audio) {
          audio = new AudioContext();
          const ctx = audio;
          let beat = 0;
          function tone(midi: number, volume: number) {
            if (!midi || ctx.state !== "running") return;
            const o = ctx.createOscillator(),
              g = ctx.createGain(),
              t = ctx.currentTime;
            o.frequency.value = 440 * 2 ** ((midi - 69) / 12);
            g.gain.setValueAtTime(0, t);
            g.gain.linearRampToValueAtTime(volume, t + 0.035);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 1.18);
            o.connect(g).connect(ctx.destination);
            o.start(t);
            o.stop(t + 1.2);
          }
          timer = window.setInterval(() => {
            if (ctx.state !== "running") return;
            if (beat % 4 === 0) tone(bass[beat / 4], 0.044);
            tone(lead[beat], 0.028);
            beat = (beat + 1) % lead.length;
          }, 370);
        }
        if (audio.state === "suspended") void audio.resume().catch(() => {});
      } catch {
        return;
      }
    }
    function visibility() {
      if (document.hidden) void audio?.suspend();
      else play();
    }
    document.addEventListener("pointerdown", play);
    document.addEventListener("keydown", play);
    document.addEventListener("visibilitychange", visibility);
    if (navigator.userActivation?.hasBeenActive) play();
    return () => {
      clearInterval(timer);
      void audio?.close();
      document.removeEventListener("pointerdown", play);
      document.removeEventListener("keydown", play);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [enabled]);
}
