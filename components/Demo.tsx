'use client';

import { useEffect, useRef } from 'react';
import type { MovimientoResuelto } from '@/lib/tipos';
import { fuentesVideo, indicesConVideo, tieneVideo } from '@/lib/videos';
import { fuentesImagen, esVaiven } from '@/lib/imagenes';
import ImagenAnimada from './ImagenAnimada';

/** Cuánto dura aprox. una repetición cuando se muestra una imagen fija (no hay
 *  video cuya duración real usar), para estimar cuánto quedarse en pantalla. */
const MS_POR_REP_IMAGEN = 1400;
const MS_MIN_IMAGEN = 2200;
const MS_MAX_IMAGEN = 9000;

/** Si el texto de reps no es un número simple (rangos, "hasta fallo", segundos,
 *  etc.), cuántas veces repetir el video / en cuántas "reps" basar la imagen. */
const REPS_POR_DEFECTO = 3;
const REPS_MAX = 8;

/** Repeticiones objetivo del paso: el número si el texto es uno simple
 *  ("1" -> 1), o un valor por defecto si no se puede leer uno (rangos como
 *  "10-15", "Hasta fallo técnico...", ejercicios por segundos, etc.). */
function repsObjetivo(m: MovimientoResuelto | undefined): number {
  const texto = m?.reps;
  if (!texto) return REPS_POR_DEFECTO;
  const n = parseInt(texto, 10);
  if (!Number.isFinite(n) || n <= 0 || String(n) !== texto.trim()) return REPS_POR_DEFECTO;
  return Math.min(n, REPS_MAX);
}

/**
 * Demo grande de la técnica, pensada para verse a un metro o más del pc.
 *
 * Con un solo ejercicio el video (o imagen) queda en loop indefinido. En una
 * ronda con varios, cada video representa una repetición: se repite tantas
 * veces como pida el paso (p. ej. "1 reps" = una sola pasada) y recién ahí
 * avanza al siguiente; si el texto no es un número simple (un rango, "hasta
 * fallo técnico", segundos) se usa una cantidad por defecto razonable. Una
 * imagen fija no tiene video del que colgarse, así que se queda en pantalla
 * el tiempo estimado que tomarían esas repeticiones. Tocar una fila de la
 * lista la muestra aquí.
 */
export default function Demo({
  movimientos,
  activo,
  onCambiar,
  className = '',
}: {
  movimientos: MovimientoResuelto[];
  /** Posición ya resuelta (ver demoResuelta): siempre un movimiento con video o imagen. */
  activo: number;
  onCambiar: (i: number) => void;
  className?: string;
}) {
  const conVideo = indicesConVideo(movimientos);
  const m = movimientos[activo];
  const varios = conVideo.length > 1;
  const vueltas = useRef(0);
  const id = m?.ejercicio.id;
  const esVideo = id ? tieneVideo(id) : false;
  const fuentes = id && esVideo ? fuentesVideo(id, m?.lado) : null;
  const objetivo = repsObjetivo(m);
  const framesImagen = id && !esVideo ? fuentesImagen(id) : [];
  // Imagen con varios frames (p. ej. abajo/arriba de un peso muerto): cada
  // vuelta completa del loop de ImagenAnimada cuenta como una repetición,
  // igual que un "onEnded" de video. Una imagen de un solo frame no tiene de
  // qué colgarse, así que sigue usando el tiempo estimado más abajo.
  const multiFrame = framesImagen.length > 1;

  useEffect(() => {
    vueltas.current = 0;
  }, [id, activo, fuentes?.mp4]);

  // Imagen fija (un solo frame) en una ronda con varios ejercicios: no hay
  // "onEnded" del que colgarse, así que se estima cuánto durarían esas
  // repeticiones y se avanza sola. Las imágenes con varios frames avanzan
  // solas cuando ImagenAnimada termina sus repeticiones, no por tiempo.
  useEffect(() => {
    if (!varios || esVideo || multiFrame || !m) return;
    const ms = Math.min(MS_MAX_IMAGEN, Math.max(MS_MIN_IMAGEN, objetivo * MS_POR_REP_IMAGEN));
    const t = setTimeout(() => {
      onCambiar(conVideo[(conVideo.indexOf(activo) + 1) % conVideo.length]);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, ms);
    return () => clearTimeout(t);
  }, [activo, esVideo, varios, multiFrame, m, objetivo]);

  if (!m || activo < 0) return null;

  const alTerminar = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const v = e.currentTarget;
    if (varios) {
      vueltas.current += fuentes?.reps ?? 1;
      if (vueltas.current >= objetivo) {
        onCambiar(conVideo[(conVideo.indexOf(activo) + 1) % conVideo.length]);
        return;
      }
    }
    v.currentTime = 0;
    void v.play().catch(() => {});
  };

  // Imagen de varios frames: ImagenAnimada ya cuenta las pasadas y espera a
  // que la última se pinte antes de avisar, así que acá solo falta avanzar.
  const avanzarImagen = () => {
    onCambiar(conVideo[(conVideo.indexOf(activo) + 1) % conVideo.length]);
  };

  return (
    <figure
      className={`relative aspect-square overflow-hidden rounded-3xl border border-borde ${className}`}
      // Mismo degradé gris claro del fondo de los videos: sin bordes raros si el video no llena justo.
      style={{ background: 'linear-gradient(180deg,var(--color-estudio),var(--color-estudio-bajo))' }}
    >
      {fuentes ? (
        <video
          // El archivo va en la key: al cambiar de mano con el mismo ejercicio hay que recargar el video.
          key={`${fuentes.mp4}-${activo}`}
          className="h-full w-full object-contain"
          autoPlay
          muted
          playsInline
          preload="auto"
          loop={!varios}
          onEnded={varios ? alTerminar : undefined}
          aria-label={`Técnica: ${m.ejercicio.nombre}`}
        >
          <source src={fuentes.webm} type="video/webm" />
          <source src={fuentes.mp4} type="video/mp4" />
        </video>
      ) : (
        <ImagenAnimada
          key={`${id}-${activo}`}
          frames={framesImagen}
          vaiven={!!id && esVaiven(id)}
          alt={`Técnica: ${m.ejercicio.nombre}`}
          className="h-full w-full object-contain"
          repeticiones={varios ? objetivo : undefined}
          onCompletar={varios ? avanzarImagen : undefined}
        />
      )}

      {varios ? (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 backdrop-blur">
          {conVideo.map((i) => (
            <button
              key={i}
              onClick={() => onCambiar(i)}
              aria-label={`Ver ${movimientos[i].ejercicio.nombre}`}
              className={`h-2 rounded-full transition-all ${i === activo ? 'w-6 bg-white' : 'w-2 bg-white/45'}`}
            />
          ))}
        </div>
      ) : null}
    </figure>
  );
}
