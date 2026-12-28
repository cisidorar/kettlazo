'use client';

import { useMemo } from 'react';
import { compilarSesion } from '@/lib/compilador';
import { PROGRAMA_ACTUAL } from '@/data/programas/la-forja-iniciacion';
import { DESCRIPCION_IMPLEMENTO, PATRONES, patronDe } from '@/lib/patrones';
import { leerCantidad, textoCantidad } from '@/lib/cantidad';
import { ETIQUETA_LADO, type MovimientoResuelto, type Nivel } from '@/lib/tipos';
import { Hoja } from './Piezas';
import EjercicioVisual from './EjercicioVisual';

/** Ficha de un ejercicio: qué trabaja, con qué, y en cuántas rutinas aparece. */
export default function FichaEjercicio({
  m,
  nivel,
  onCerrar,
}: {
  m: MovimientoResuelto | null;
  nivel: Nivel;
  onCerrar: () => void;
}) {
  const apariciones = useMemo(() => {
    if (!m) return [];
    return PROGRAMA_ACTUAL.sesiones.filter((s) =>
      compilarSesion(s, nivel).some((p) => p.movimientos.some((x) => x.ejercicio.id === m.ejercicio.id)),
    );
  }, [m, nivel]);

  if (!m) return <Hoja abierta={false} onCerrar={onCerrar} titulo="">{null}</Hoja>;
  const patron = patronDe(m.ejercicio.id);
  const info = PATRONES[patron];
  const cantidad = textoCantidad(m);
  const { detalle } = leerCantidad(m);

  return (
    <Hoja abierta onCerrar={onCerrar} titulo={m.ejercicio.nombre}>
      <div className="flex items-center gap-4">
        <span className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-3xl bg-superficie-alta text-tenue">
          <EjercicioVisual ejercicioId={m.ejercicio.id} lado={m.lado} className="h-20 w-20" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide uppercase" style={{ color: info.color }}>
            {info.etiqueta}
          </p>
          <h2 className="text-2xl leading-tight font-bold tracking-tight">{m.ejercicio.nombre}</h2>
          <p className="text-sm text-tenue">{info.descripcion}</p>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-2">
        {cantidad ? (
          <div className="rounded-2xl bg-superficie-alta p-3">
            <dt className="text-xs text-tenue">En esta rutina</dt>
            <dd className="tabular mt-1 text-lg font-bold">{cantidad}</dd>
            {detalle ? <dd className="tabular text-xs text-tenue">{detalle}</dd> : null}
          </div>
        ) : null}
        <div className="rounded-2xl bg-superficie-alta p-3">
          <dt className="text-xs text-tenue">Implemento</dt>
          <dd className="mt-1 font-semibold">{DESCRIPCION_IMPLEMENTO[m.ejercicio.implemento]}</dd>
        </div>
        {m.lado && m.lado !== 'ambos' ? (
          <div className="rounded-2xl bg-superficie-alta p-3">
            <dt className="text-xs text-tenue">Lado</dt>
            <dd className="mt-1 font-semibold first-letter:uppercase">{ETIQUETA_LADO[m.lado]}</dd>
          </div>
        ) : null}
        <div className="rounded-2xl bg-superficie-alta p-3">
          <dt className="text-xs text-tenue">Aparece en</dt>
          <dd className="mt-1 font-semibold">
            {apariciones.length} de {PROGRAMA_ACTUAL.sesiones.length} rutinas
          </dd>
        </div>
      </dl>

      {m.ejercicio.nota || m.nota ? (
        <div className="mt-4 rounded-2xl border border-borde p-4 text-sm text-tenue">
          {[m.ejercicio.nota, m.nota].filter(Boolean).join(' · ')}
        </div>
      ) : null}

      {apariciones.length ? (
        <div className="mt-5">
          <p className="mb-2 text-xs font-semibold tracking-wide text-tenue uppercase">Dónde aparece</p>
          <div className="flex flex-wrap gap-1.5">
            {apariciones.map((s) => (
              <span key={s.id} className="rounded-lg bg-superficie-alta px-2 py-1 text-xs text-tenue">
                S{s.semana}·{s.letra}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      <button
        onClick={onCerrar}
        className="mt-6 w-full rounded-2xl border border-borde bg-superficie-alta py-3 font-semibold transition hover:border-tenue"
      >
        Cerrar
      </button>
    </Hoja>
  );
}
