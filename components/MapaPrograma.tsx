'use client';

import type { Sesion } from '@/lib/tipos';

/** Todas las sesiones como una grilla de semanas x 4 rutinas. */
export default function MapaPrograma({
  sesiones,
  hechas,
  proximaId,
  onElegir,
}: {
  sesiones: Sesion[];
  hechas: Set<string>;
  proximaId: string;
  onElegir: (s: Sesion) => void;
}) {
  const semanas = [...new Set(sesiones.map((s) => s.semana))];

  return (
    <div className="space-y-2">
      {semanas.map((semana) => {
        const delaSemana = sesiones.filter((s) => s.semana === semana);
        const completas = delaSemana.filter((s) => hechas.has(s.id)).length;
        return (
          <div key={semana} className="grid grid-cols-[2.25rem_1fr_auto] items-center gap-2">
            <span className="text-xs font-semibold text-tenue">S{semana}</span>
            <div className="grid grid-cols-4 gap-2">
              {delaSemana.map((s) => {
                const hecha = hechas.has(s.id);
                const proxima = s.id === proximaId;
                const estilo = proxima
                  ? 'border-brasa bg-brasa text-black'
                  : hecha
                    ? 'border-listo/40 bg-listo/10 text-listo'
                    : 'border-borde bg-superficie-alta text-tenue hover:border-tenue hover:text-tinta';
                return (
                  <button
                    key={s.id}
                    onClick={() => onElegir(s)}
                    title={`Semana ${s.semana} · Rutina ${s.letra}${s.nombre ? ` — ${s.nombre}` : ''}`}
                    className={`grid h-11 place-items-center rounded-xl border text-sm font-bold transition ${estilo}`}
                  >
                    {hecha && !proxima ? '✓' : s.letra}
                  </button>
                );
              })}
            </div>
            <span className="tabular w-8 text-right text-xs text-tenue">{completas}/4</span>
          </div>
        );
      })}
    </div>
  );
}
