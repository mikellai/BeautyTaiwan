export const art = (name: string) =>
  import.meta.env.BASE_URL + "media/" + name + ".webp";
let waiting: AbortController | undefined;
export function stop() {
  waiting?.abort();
  try {
    window.speechSynthesis?.cancel();
  } catch {
    /* Some devices disable the service. */
  }
}
export function speak(text: string, error: () => void) {
  stop();
  const controller = (waiting = new AbortController());
  const { signal } = controller;
  function fail() {
    if (signal.aborted) return;
    controller.abort();
    error();
  }
  try {
    const synth = window.speechSynthesis;
    if (!synth) return fail();
    const play = () => {
      if (signal.aborted) return;
      try {
        const voice = synth
          .getVoices()
          .find(
            (v) => v.localService && /^zh[-_](?:Hant[-_])?TW$/i.test(v.lang),
          );
        if (!voice) return false;
        const line = new SpeechSynthesisUtterance(text);
        line.voice = voice;
        line.lang = "zh-TW";
        line.rate = 0.88;
        line.onerror = fail;
        synth.speak(line);
        return true;
      } catch {
        fail();
        return true;
      }
    };
    if (play()) return;
    const timer = window.setTimeout(fail, 1400);
    const ready = () => {
      if (play()) clear();
    };
    function clear() {
      window.clearTimeout(timer);
      synth.removeEventListener("voiceschanged", ready);
    }
    signal.addEventListener("abort", clear, { once: true });
    synth.addEventListener("voiceschanged", ready);
  } catch {
    fail();
  }
}
let context: AudioContext | undefined;
export function pop() {
  if (!window.AudioContext) return;
  try {
    context ??= new AudioContext();
    const o = context.createOscillator(),
      g = context.createGain(),
      t = context.currentTime;
    o.frequency.setValueAtTime(460, t);
    o.frequency.exponentialRampToValueAtTime(850, t + 0.085);
    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
    o.connect(g).connect(context.destination);
    o.start();
    o.stop(t + 0.16);
  } catch {
    /* A device without audio output can still use the map. */
  }
}
