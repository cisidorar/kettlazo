'use client';

import type { Pose } from '@/lib/poses';

type Pt = [number, number];

/** Kettlebell: mismo motivo del logo (aro + cuerpo), a escala de ícono. */
function Kb({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-3.4" r="2.5" fill="none" stroke="var(--color-brasa)" strokeWidth="2" />
      <circle cx="0" cy="2.6" r="4.6" fill="var(--color-brasa)" />
    </g>
  );
}

function Figura({ cabeza, segmentos, kb }: { cabeza: Pt; segmentos: Pt[][]; kb?: { x: number; y: number; s?: number } }) {
  return (
    <>
      {segmentos.map((seg, i) => (
        <polyline
          key={i}
          points={seg.map((p) => p.join(',')).join(' ')}
          fill="none"
          stroke="currentColor"
          strokeWidth={4.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      <circle cx={cabeza[0]} cy={cabeza[1]} r="4.6" fill="currentColor" />
      {kb ? <Kb x={kb.x} y={kb.y} s={kb.s} /> : null}
    </>
  );
}

const CONTENIDO: Record<Pose, React.ReactNode> = {
  // Bisagra de cadera, campana pasando por delante entre las piernas.
  swing: (
    <Figura
      cabeza={[41, 20]}
      segmentos={[
        [
          [41, 25],
          [30, 36],
        ],
        [
          [41, 25],
          [45, 40],
        ],
        [
          [30, 36],
          [26, 48],
          [24, 58],
        ],
        [
          [30, 36],
          [34, 47],
          [37, 58],
        ],
      ]}
      kb={{ x: 45, y: 44 }}
    />
  ),
  // Swing hasta jalón: campana sube hasta el mentón, codo arriba.
  jalon: (
    <Figura
      cabeza={[36, 19]}
      segmentos={[
        [
          [36, 24],
          [29, 35],
        ],
        [
          [36, 24],
          [42, 20],
          [37, 26],
        ],
        [
          [29, 35],
          [26, 47],
          [24, 58],
        ],
        [
          [29, 35],
          [33, 47],
          [36, 58],
        ],
      ]}
      kb={{ x: 37, y: 27 }}
    />
  ),
  // Un brazo extendido sobre la cabeza, campana bloqueada arriba.
  snatch: (
    <Figura
      cabeza={[30, 19]}
      segmentos={[
        [
          [30, 24],
          [29, 35],
        ],
        [
          [30, 24],
          [39, 13],
        ],
        [
          [30, 24],
          [24, 30],
        ],
        [
          [29, 35],
          [26, 47],
          [24, 58],
        ],
        [
          [29, 35],
          [33, 47],
          [36, 58],
        ],
      ]}
      kb={{ x: 41, y: 8, s: 0.9 }}
    />
  ),
  // Campana apoyada en el hombro ("en rack").
  clean: (
    <Figura
      cabeza={[29, 19]}
      segmentos={[
        [
          [29, 24],
          [30, 36],
        ],
        [
          [29, 24],
          [38, 27],
        ],
        [
          [30, 36],
          [26, 47],
          [24, 58],
        ],
        [
          [30, 36],
          [34, 47],
          [37, 58],
        ],
      ]}
      kb={{ x: 41, y: 28, s: 0.9 }}
    />
  ),
  // Campana en ocho entre las piernas, tronco flectado.
  figura8: (
    <Figura
      cabeza={[38, 21]}
      segmentos={[
        [
          [38, 26],
          [32, 37],
        ],
        [
          [38, 26],
          [44, 36],
        ],
        [
          [38, 26],
          [30, 34],
        ],
        [
          [32, 37],
          [27, 48],
          [25, 58],
        ],
        [
          [32, 37],
          [37, 48],
          [40, 58],
        ],
      ]}
      kb={{ x: 33, y: 47, s: 0.8 }}
    />
  ),
  // Brazo bloqueado arriba, campana sobre la cabeza (press/empuje).
  press: (
    <Figura
      cabeza={[29, 20]}
      segmentos={[
        [
          [29, 25],
          [30, 36],
        ],
        [
          [29, 25],
          [39, 14],
        ],
        [
          [29, 25],
          [24, 30],
        ],
        [
          [30, 36],
          [28, 47],
          [27, 58],
        ],
        [
          [30, 36],
          [32, 47],
          [33, 58],
        ],
      ]}
      kb={{ x: 41, y: 9, s: 0.9 }}
    />
  ),
  // Campana circulando la cabeza, ambas manos cerca de la cara.
  halo: (
    <Figura
      cabeza={[32, 22]}
      segmentos={[
        [
          [32, 27],
          [31, 37],
        ],
        [
          [32, 16],
          [26, 20],
        ],
        [
          [32, 16],
          [38, 20],
        ],
        [
          [31, 37],
          [29, 48],
          [28, 58],
        ],
        [
          [31, 37],
          [34, 48],
          [36, 58],
        ],
      ]}
      kb={{ x: 42, y: 20, s: 0.8 }}
    />
  ),
  // Tronco horizontal, campana tirada hacia la cadera (remo).
  remo: (
    <Figura
      cabeza={[44, 22]}
      segmentos={[
        [
          [40, 24],
          [26, 33],
        ],
        [
          [40, 24],
          [40, 33],
        ],
        [
          [26, 33],
          [26, 46],
          [25, 58],
        ],
        [
          [26, 33],
          [32, 46],
          [34, 58],
        ],
      ]}
      kb={{ x: 40, y: 38 }}
    />
  ),
  // Sentadilla con campana sostenida al pecho.
  sentadilla: (
    <Figura
      cabeza={[32, 18]}
      segmentos={[
        [
          [32, 23],
          [32, 34],
        ],
        [
          [32, 26],
          [37, 30],
        ],
        [
          [32, 26],
          [27, 30],
        ],
        [
          [32, 34],
          [24, 42],
          [24, 58],
        ],
        [
          [32, 34],
          [40, 42],
          [40, 58],
        ],
      ]}
      kb={{ x: 32, y: 33 }}
    />
  ),
  // Sentadilla cosaca: una pierna extendida al costado.
  'sentadilla-cosaca': (
    <Figura
      cabeza={[30, 20]}
      segmentos={[
        [
          [30, 25],
          [32, 36],
        ],
        [
          [30, 25],
          [24, 31],
        ],
        [
          [30, 25],
          [36, 31],
        ],
        [
          [32, 36],
          [26, 44],
          [22, 46],
        ],
        [
          [32, 36],
          [40, 46],
          [46, 58],
        ],
      ]}
      kb={{ x: 30, y: 32, s: 0.85 }}
    />
  ),
  // Sentadilla de peso corporal, sin campana, manos al frente.
  'sentadilla-corporal': (
    <Figura
      cabeza={[32, 18]}
      segmentos={[
        [
          [32, 23],
          [32, 34],
        ],
        [
          [32, 27],
          [40, 27],
        ],
        [
          [32, 27],
          [24, 27],
        ],
        [
          [32, 34],
          [24, 42],
          [24, 58],
        ],
        [
          [32, 34],
          [40, 42],
          [40, 58],
        ],
      ]}
    />
  ),
  // Bisagra de cadera con la espalda recta, campana cerca del piso.
  'peso-muerto': (
    <Figura
      cabeza={[46, 18]}
      segmentos={[
        [
          [43, 21],
          [30, 34],
        ],
        [
          [43, 21],
          [46, 40],
        ],
        [
          [30, 34],
          [27, 46],
          [25, 58],
        ],
        [
          [30, 34],
          [34, 46],
          [36, 58],
        ],
      ]}
      kb={{ x: 46, y: 44 }}
    />
  ),
  // Peso muerto a un pie: pierna libre extendida atrás.
  'peso-muerto-un-pie': (
    <Figura
      cabeza={[48, 20]}
      segmentos={[
        [
          [45, 23],
          [32, 33],
        ],
        [
          [45, 23],
          [47, 40],
        ],
        [
          [32, 33],
          [28, 45],
          [26, 58],
        ],
        [
          [32, 33],
          [42, 32],
          [54, 30],
        ],
      ]}
      kb={{ x: 47, y: 44 }}
    />
  ),
  // Estocada, una rodilla adelante y otra casi al piso.
  estocada: (
    <Figura
      cabeza={[30, 18]}
      segmentos={[
        [
          [30, 23],
          [30, 35],
        ],
        [
          [30, 27],
          [24, 33],
        ],
        [
          [30, 27],
          [36, 33],
        ],
        [
          [30, 35],
          [22, 42],
          [22, 58],
        ],
        [
          [30, 35],
          [38, 44],
          [40, 56],
        ],
      ]}
      kb={{ x: 24, y: 37 }}
    />
  ),
  // Marcha en el lugar, rodilla arriba, campana en un brazo.
  marcha: (
    <Figura
      cabeza={[32, 17]}
      segmentos={[
        [
          [32, 22],
          [31, 35],
        ],
        [
          [32, 25],
          [26, 30],
        ],
        [
          [32, 25],
          [38, 30],
        ],
        [
          [31, 35],
          [26, 40],
          [30, 48],
        ],
        [
          [31, 35],
          [36, 46],
          [37, 58],
        ],
      ]}
      kb={{ x: 26, y: 32, s: 0.85 }}
    />
  ),
  // Codo pegado al torso, campana subiendo (curl).
  curl: (
    <Figura
      cabeza={[32, 19]}
      segmentos={[
        [
          [32, 24],
          [32, 36],
        ],
        [
          [32, 27],
          [37, 27],
        ],
        [
          [32, 27],
          [27, 30],
        ],
        [
          [32, 36],
          [30, 47],
          [29, 58],
        ],
        [
          [32, 36],
          [34, 47],
          [35, 58],
        ],
      ]}
      kb={{ x: 39, y: 29, s: 0.8 }}
    />
  ),
  // Flexión: tronco recto y horizontal, apoyado en manos y pies.
  flexion: (
    <Figura
      cabeza={[46, 34]}
      segmentos={[
        [
          [42, 35],
          [22, 40],
        ],
        [
          [40, 35],
          [40, 46],
        ],
        [
          [22, 40],
          [20, 46],
        ],
      ]}
    />
  ),
  // Flexión hindú: cadera arriba, luego el tronco se hunde adelante.
  'flexion-hindu': (
    <Figura
      cabeza={[42, 38]}
      segmentos={[
        [
          [38, 36],
          [26, 30],
          [18, 46],
        ],
        [
          [38, 36],
          [38, 46],
        ],
        [
          [26, 30],
          [22, 24],
        ],
      ]}
    />
  ),
  // Plancha estática, cuerpo alineado y firme.
  plancha: (
    <Figura
      cabeza={[46, 32]}
      segmentos={[
        [
          [42, 33],
          [20, 38],
        ],
        [
          [40, 33],
          [40, 44],
        ],
        [
          [20, 38],
          [18, 44],
        ],
      ]}
    />
  ),
  // Escalada de montaña: plancha con una rodilla llevada al pecho.
  escalada: (
    <Figura
      cabeza={[46, 30]}
      segmentos={[
        [
          [42, 32],
          [24, 36],
        ],
        [
          [40, 32],
          [40, 44],
        ],
        [
          [24, 36],
          [30, 30],
          [36, 32],
        ],
      ]}
    />
  ),
  // Hollow rock: cuerpo en banana, brazos y piernas elevados.
  hollow: (
    <Figura
      cabeza={[20, 42]}
      segmentos={[
        [
          [24, 39],
          [34, 46],
          [46, 40],
        ],
        [
          [16, 36],
          [24, 39],
        ],
      ]}
    />
  ),
  // Extensión de luchador: puente, espalda arqueada.
  extension: (
    <Figura
      cabeza={[44, 50]}
      segmentos={[
        [
          [40, 46],
          [30, 32],
          [22, 40],
        ],
        [
          [30, 32],
          [30, 46],
          [24, 56],
        ],
        [
          [30, 32],
          [38, 44],
          [40, 56],
        ],
      ]}
    />
  ),
};

/** Ilustración propia del movimiento (no una foto): swing, jalón, sentadilla, etc. */
export default function Pictograma({ pose, className = 'h-10 w-10' }: { pose: Pose; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {CONTENIDO[pose]}
    </svg>
  );
}
