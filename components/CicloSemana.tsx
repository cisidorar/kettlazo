'use client';

import type { CSSProperties } from 'react';
import { ELEMENTOS, elementoDe } from '@/lib/elementos';
import type { Sesion } from '@/lib/tipos';
import { Icono } from './Piezas';

/** Las cuatro rutinas de la semana como los cuatro elementos: hecha, la que toca y las que faltan. */
export default function CicloSemana({
  sesiones,
  actualId,
  hechas,
  onElegir,
}: {
  sesiones: Sesion[];
  actualId: string;
  hechas: Set<string>;
  onElegir: (s: Sesion) => void;
}) {
  return (
    <ol className="grid grid-cols-4 gap-3 max-sm:gap-2">
      {sesiones.map((s) => {
        const el = elementoDe(s);
        const toca = s.id === actualId;
        const hecha = hechas.has(s.id);
        return (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => onElegir(s)}
              aria-current={toca ? 'step' : undefined}
              aria-label={`Rutina ${s.letra}, ${ELEMENTOS[el].nombre}${s.nombre ? `, ${s.nombre}` : ''}${
                toca ? ', toca hoy' : hecha ? ', completada' : ''
              }. Ver el plan`}
              style={{ '--e': ELEMENTOS[el].color } as CSSProperties}
              className={`flex min-h-14 w-full cursor-pointer items-center justify-center gap-2.5 px-2 text-lg transition-[background-color,scale] duration-150 active:scale-[0.97] max-sm:flex-col max-sm:gap-1 max-sm:py-2 max-sm:text-base ${
                toca ? 'bg-brasa font-extrabold text-hondo' : 'bg-superficie-alta hover:bg-borde'
              }`}
            >
              <Icono nombre={el} className={`h-7 w-7 shrink-0 ${toca ? '' : 'text-(--e)'}`} />
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>
                {ELEMENTOS[el].nombre}
                  {toca ? ', hoy' : ''}
                </span>
                {hecha ? <Icono nombre="check" className="h-5 w-5" /> : null}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
