'use client';

import type { CSSProperties } from 'react';
import Pictograma from './Pictograma';
import ImagenAnimada from './ImagenAnimada';
import { poseDe } from '@/lib/poses';
import type { Lado } from '@/lib/tipos';
import { tieneVideo, fuentesVideo } from '@/lib/videos';
import { tieneImagen, fuentesImagen, esVaiven } from '@/lib/imagenes';

/** Miniatura del movimiento: el video real si existe; si no, una imagen (o
 *  varias alternadas, ver ImagenAnimada) si existe; si no, el pictograma SVG
 *  de siempre. Así se puede ir agregando video o imagen ejercicio por
 *  ejercicio sin romper nada. */
export default function EjercicioVisual({
  ejercicioId,
  lado,
  className = 'h-10 w-10',
}: {
  ejercicioId: string;
  /** Con qué mano va el paso, para mostrar el video de ese lado si existe. */
  lado?: Lado;
  className?: string;
}) {
  if (tieneVideo(ejercicioId)) {
    const { webm, mp4 } = fuentesVideo(ejercicioId, lado);
    return (
      <video key={mp4} className={`${className} rounded-xl object-cover`} autoPlay loop muted playsInline>
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
    );
  }

  if (tieneImagen(ejercicioId)) {
    return (
      <ImagenAnimada
        key={ejercicioId}
        frames={fuentesImagen(ejercicioId)}
        vaiven={esVaiven(ejercicioId)}
        alt=""
        className={`${className} rounded-xl object-cover`}
      />
    );
  }

  // Sin foto ni video: el pictograma va sobre el mismo fondo gris claro de las fotos,
  // con figura celeste y kettlebell negra como el maniquí 3D, para que la lista se lea
  // como una sola familia y no parezca que falta la imagen.
  return (
    <span
      className={`${className} grid place-items-center overflow-hidden rounded-xl`}
      style={
        {
          background: 'linear-gradient(180deg,var(--color-estudio),var(--color-estudio-bajo))',
          color: '#45aee8',
          '--color-brasa': '#1b1d20',
        } as CSSProperties
      }
    >
      <Pictograma pose={poseDe(ejercicioId)} className="h-[88%] w-[88%]" />
    </span>
  );
}
