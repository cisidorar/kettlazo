import type { ReactNode } from 'react';
import type { Elemento } from '@/lib/elementos';

/** Borde rasgado entre el panel y la escena. */
function Rasgado() {
  const x = [16, 25, 8, 28, 12, 23, 5, 25, 11, 28, 9, 25, 13, 22, 6, 22, 14];
  const pts = x.map((v, i) => `${v},${(i * 1000) / (x.length - 1)}`);
  return (
    <svg viewBox="0 0 34 1000" preserveAspectRatio="none" className="absolute inset-y-0 -left-px z-10 hidden h-full w-[34px] lg:block" aria-hidden>
      <polygon points={`0,0 ${pts.join(' ')} 0,1000`} fill="var(--color-fondo)" />
      <polyline points={pts.join(' ')} fill="none" stroke="var(--color-tinta)" strokeWidth="8" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** El patio donde entrena la figura: uno por elemento, en /public/escenas/<elemento>.webp (cuadrados, piso vacío al centro). */
export default function Escena({
  elemento,
  children,
  centro,
  className = '',
}: {
  elemento: Elemento;
  /** Lo que va sobre el piso: ver Figura. */
  children?: ReactNode;
  /** Centrado en el panel, fuera del lienzo recortado. */
  centro?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`escena relative overflow-hidden ${className}`}>
      <div className="escena-lienzo">
        {/* eslint-disable-next-line @next/next/no-img-element -- export estático: next/image no optimiza */}
        <img key={elemento} src={`/escenas/${elemento}.webp`} alt="" className="absolute inset-0 h-full w-full" fetchPriority="high" />
        {children}
      </div>
      {centro ? <div className="absolute inset-0 grid place-items-center">{centro}</div> : null}
      <Rasgado />
    </div>
  );
}
