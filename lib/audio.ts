'use client';

/** Beeps sintetizados con WebAudio (sin archivos) + vibración.
 *  En iOS el AudioContext solo se puede crear/reanudar desde un gesto del
 *  usuario, por eso despertarAudio() se llama en el botón de empezar. */

let ctx: AudioContext | null = null;

type ConstructorAudio = typeof AudioContext;

export function despertarAudio(): void {
  if (typeof window === 'undefined') return;
  if (!ctx) {
    const AC: ConstructorAudio | undefined =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: ConstructorAudio }).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
}

/** ¿Ya suena? Si el navegador exige un gesto del usuario, el contexto queda suspendido. */
export function audioListo(): boolean {
  return !!ctx && ctx.state === 'running';
}

type Tono = 'aviso' | 'cambio' | 'fin';

const TONOS: Record<Tono, { frecuencia: number; duracion: number; volumen: number }> = {
  aviso: { frecuencia: 880, duracion: 0.12, volumen: 0.85 },
  cambio: { frecuencia: 1320, duracion: 0.34, volumen: 1 },
  fin: { frecuencia: 523, duracion: 0.8, volumen: 1 },
};

/** Un beep real suena "más fuerte" no solo con más ganancia sino con más
 *  armónicos: una sola onda seno se satura rápido al oído. Apilamos el tono
 *  principal (cuadrada, la forma con más armónicos y la que más "corta")
 *  con una octava arriba y una octava abajo, y le pasamos todo por un
 *  compresor de dinámica: eso deja subir el volumen general sin que se
 *  distorsione feo, que es lo que hace que un beep se sienta nítido y se
 *  escuche por sobre el ruido/jadeo de un entreno con pesas. */
export function sonar(tono: Tono): void {
  if (!ctx || ctx.state !== 'running') return;
  const { frecuencia, duracion, volumen } = TONOS[tono];
  const ahora = ctx.currentTime;

  const compresor = ctx.createDynamicsCompressor();
  compresor.threshold.setValueAtTime(-28, ahora);
  compresor.knee.setValueAtTime(24, ahora);
  compresor.ratio.setValueAtTime(14, ahora);
  compresor.attack.setValueAtTime(0.002, ahora);
  compresor.release.setValueAtTime(0.22, ahora);
  compresor.connect(ctx.destination);

  const maestro = ctx.createGain();
  maestro.gain.setValueAtTime(1.6, ahora);
  maestro.connect(compresor);

  const capa = (freq: number, tipo: OscillatorType, vol: number, dur: number) => {
    const osc = ctx!.createOscillator();
    const gain = ctx!.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, ahora);
    gain.gain.setValueAtTime(0.0001, ahora);
    gain.gain.exponentialRampToValueAtTime(vol, ahora + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, ahora + dur);
    osc.connect(gain).connect(maestro);
    osc.start(ahora);
    osc.stop(ahora + dur + 0.03);
  };

  capa(frecuencia, 'square', volumen, duracion);
  capa(frecuencia * 2, 'triangle', volumen * 0.45, duracion * 0.7);
  capa(frecuencia / 2, 'sine', volumen * 0.5, duracion);
}

export function vibrar(patron: number | number[]): void {
  if (typeof navigator === 'undefined' || !('vibrate' in navigator)) return;
  try {
    navigator.vibrate(patron);
  } catch {
    /* algunos navegadores lo bloquean; da igual */
  }
}

let ultimoGolpe = -1;

/** Entrada a la hipertrofia, "fuaaaa": un barrido que sube con soplido, un golpe grave
 *  y un acorde que se queda sonando. Dura lo mismo que el estallido rojo (~1,8 s). */
export function sonarHipertrofia(): void {
  if (!ctx || ctx.state !== 'running') return;
  const t = ctx.currentTime;
  if (ultimoGolpe >= 0 && t - ultimoGolpe < 0.5) return; // montaje doble en desarrollo
  ultimoGolpe = t;

  const salida = ctx.createDynamicsCompressor();
  salida.threshold.setValueAtTime(-20, t);
  salida.ratio.setValueAtTime(12, t);
  salida.connect(ctx.destination);

  const envolvente = (inicio: number, ataque: number, fin: number, vol: number) => {
    const g = ctx!.createGain();
    g.gain.setValueAtTime(0.0001, t + inicio);
    g.gain.exponentialRampToValueAtTime(vol, t + inicio + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + fin);
    g.connect(salida);
    return g;
  };
  const nota = (tipo: OscillatorType, desde: number, hasta: number, inicio: number, ataque: number, fin: number, vol: number) => {
    const o = ctx!.createOscillator();
    o.type = tipo;
    o.frequency.setValueAtTime(desde, t + inicio);
    o.frequency.exponentialRampToValueAtTime(hasta, t + Math.min(fin, inicio + 0.45));
    o.connect(envolvente(inicio, ataque, fin, vol));
    o.start(t + inicio);
    o.stop(t + fin + 0.05);
  };

  // El barrido: dos sierras apenas desafinadas
  nota('sawtooth', 110, 880, 0, 0.35, 0.55, 0.35);
  nota('sawtooth', 112, 892, 0, 0.35, 0.55, 0.35);
  // El golpe grave
  nota('sine', 160, 45, 0.45, 0.01, 1.1, 1);
  // El acorde (la mayor)
  for (const f of [440, 554, 659, 880]) nota('square', f, f, 0.45, 0.02, 1.8, 0.14);

  // El soplido: ruido por un filtro que se abre
  const ruido = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.9), ctx.sampleRate);
  const muestras = ruido.getChannelData(0);
  for (let i = 0; i < muestras.length; i++) muestras[i] = Math.random() * 2 - 1;
  const fuente = ctx.createBufferSource();
  fuente.buffer = ruido;
  const filtro = ctx.createBiquadFilter();
  filtro.type = 'bandpass';
  filtro.frequency.setValueAtTime(300, t);
  filtro.frequency.exponentialRampToValueAtTime(5000, t + 0.5);
  fuente.connect(filtro).connect(envolvente(0, 0.45, 0.9, 0.5));
  fuente.start(t);
}
