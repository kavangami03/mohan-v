/**
 * Built-in background music, made in the browser (no file to download):
 * a tanpura drone with slow santoor phrases in the mood of Raag Maand.
 * Plucks are Karplus-Strong strings rendered once into buffers.
 */
const SA = 146.83; // D3
const ratio = (semi: number) => 2 ** (semi / 12);
/** Phrases in semitones above Sa; null = rest */
const PHRASES: (number | null)[][] = [
  [12, 14, 16, null, 19, 17, 16, 14, 12, null, null, null],
  [19, 21, 19, 17, 16, null, 14, 16, 12, null, null, null],
  [16, 17, 19, null, 21, 24, 23, 21, 19, null, null, null],
  [24, 23, 21, 19, 17, 16, 14, 16, 14, 12, null, null],
];

function pluck(ctx: BaseAudioContext, freq: number, seconds: number, damp: number) {
  const sr = ctx.sampleRate;
  const period = Math.max(2, Math.round(sr / freq));
  const buffer = ctx.createBuffer(1, Math.floor(sr * seconds), sr);
  const data = buffer.getChannelData(0);
  const ring = new Float32Array(period);
  let last = 0;
  for (let i = 0; i < period; i++) last = ring[i] = 0.6 * last + 0.4 * (Math.random() * 2 - 1);
  for (let i = 0, p = 0; i < data.length; i++, p = (p + 1) % period) {
    const value = ring[p];
    data[i] = value;
    ring[p] = damp * 0.5 * (value + ring[(p + 1) % period]);
  }
  const fade = Math.floor(sr * 0.05);
  for (let i = 0; i < fade; i++) data[data.length - 1 - i] *= i / fade;
  return buffer;
}

export class Raag {
  private ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private cache = new Map<string, AudioBuffer>();
  private nextDrone = 0;
  private nextNote = 0;
  private step = 0;

  private buffer(semi: number, drone: boolean) {
    const key = `${semi}${drone}`;
    let b = this.cache.get(key);
    if (!b)
      this.cache.set(
        key,
        (b = pluck(this.ctx!, SA * ratio(semi), drone ? 4.5 : 2.6, drone ? 0.9992 : 0.997)),
      );
    return b;
  }
  private play(semi: number, at: number, gain: number, drone = false) {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    src.buffer = this.buffer(semi, drone);
    g.gain.value = gain;
    src.connect(g).connect(this.out!);
    src.start(at);
  }
  private schedule = () => {
    const ctx = this.ctx!;
    while (this.nextDrone < ctx.currentTime + 0.6) {
      [-5, 0, 0, -12].forEach((s, i) => this.play(s, this.nextDrone + i * 0.95, 0.2, true));
      this.nextDrone += 3.8;
    }
    while (this.nextNote < ctx.currentTime + 0.6) {
      const phrase = PHRASES[Math.floor(this.step / 12) % PHRASES.length];
      const note = phrase[this.step % 12];
      if (note !== null) this.play(note, this.nextNote, 0.15);
      this.step++;
      this.nextNote += 0.56;
    }
  };
  async start() {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.out = this.ctx.createGain();
      const soft = this.ctx.createBiquadFilter();
      soft.type = "lowpass";
      soft.frequency.value = 3200;
      const delay = this.ctx.createDelay(1);
      const wet = this.ctx.createGain();
      delay.delayTime.value = 0.29;
      wet.gain.value = 0.28;
      this.out.connect(soft);
      soft.connect(this.ctx.destination);
      soft.connect(delay);
      delay.connect(wet);
      wet.connect(delay);
      wet.connect(this.ctx.destination);
    }
    await this.ctx.resume();
    const now = this.ctx.currentTime;
    this.out!.gain.cancelScheduledValues(now);
    this.out!.gain.setValueAtTime(0.0001, now);
    this.out!.gain.exponentialRampToValueAtTime(0.8, now + 1.6);
    this.nextDrone = now + 0.1;
    this.nextNote = now + 2;
    this.schedule();
    this.timer = setInterval(this.schedule, 200);
  }
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    void this.ctx?.suspend();
  }
}
