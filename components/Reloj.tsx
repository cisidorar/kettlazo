import type { ReactNode } from 'react';
import type { Elemento } from '@/lib/elementos';

/** Superficie de cada elemento: 800 de ancho y se repite cada 400, para poder correrla sin saltos. */
const SUPERFICIE: Record<Elemento, string> = {
  agua: 'M0 14C70 -10 130 34 200 14S330 -10 400 14S530 34 600 14S730 -10 800 14',
  tierra: 'M0 20L60 0L110 14L170 -8L240 16L310 2L400 20L460 0L510 14L570 -8L640 16L710 2L800 20',
  fuego: 'M0 20C30 10 40 -6 50 -18C66 0 80 8 100 18C130 6 146 -10 160 -28C180 -4 196 10 220 20C250 8 262 -4 276 -16C300 6 340 14 400 20C430 10 440 -6 450 -18C466 0 480 8 500 18C530 6 546 -10 560 -28C580 -4 596 10 620 20C650 8 662 -4 676 -16C700 6 740 14 800 20',
  aire: 'M0 18C10 -8 60 -10 76 8C100 -16 160 -12 172 10C200 -6 250 -2 262 14C300 -4 370 -2 400 18C410 -8 460 -10 476 8C500 -16 560 -12 572 10C600 -6 650 -2 662 14C700 -4 770 -2 800 18',
};

/**
 * El reloj: un círculo que se llena con el elemento y se vacía con el tiempo.
 * En descanso se invierte (claro con números oscuros): se distingue a 3 m sin depender del color.
 */
export default function Reloj({
  elemento,
  fraccion,
  descanso,
  enMarcha,
  pausado,
  children,
}: {
  elemento: Elemento;
  fraccion: number;
  descanso: boolean;
  enMarcha: boolean;
  pausado: boolean;
  children: ReactNode;
}) {
  const nivel = 400 * (1 - fraccion);
  return (
    <div className={`@container relative aspect-square w-full ${descanso ? 'text-(--color-hondo)' : 'text-tinta'}`}>
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <clipPath id="reloj-vaso">
            <circle cx="200" cy="200" r="184" />
          </clipPath>
        </defs>
        <circle cx="200" cy="200" r="184" fill={descanso ? 'var(--color-tinta)' : 'var(--color-hondo)'} />
        <g clipPath="url(#reloj-vaso)" opacity={pausado ? 0.45 : 1}>
          <g style={{ transform: `translateY(${nivel}px)`, transition: 'transform 200ms linear' }}>
            <g className="reloj-corriente" style={{ animationPlayState: enMarcha ? 'running' : 'paused' }}>
              <path d={`${SUPERFICIE[elemento]}V460H0Z`} fill={descanso ? 'var(--color-brasa)' : 'var(--color-lleno)'} />
              <path d={SUPERFICIE[elemento]} fill="none" stroke={descanso ? 'var(--color-lleno)' : 'var(--color-brasa)'} strokeWidth="5" strokeLinejoin="round" />
            </g>
          </g>
        </g>
        <circle cx="200" cy="200" r="196" fill="none" stroke="var(--color-tinta)" strokeWidth="4.5" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  );
}
