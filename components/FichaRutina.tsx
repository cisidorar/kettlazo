'use client';

import { useMemo } from 'react';
import { compilarSesion, duracionEstimadaSeg, formatearDuracion } from '@/lib/compilador';
import { patronDe, type Patron } from '@/lib/patrones';
import { type MovimientoResuelto, type Nivel, type Sesion } from '@/lib/tipos';
import { Boton, Etiqueta, Hoja, Icono, Zonas } from './Piezas';
import BloqueVista from './BloqueVista';
import { elementoDe } from '@/lib/elementos';
import { vistaBloque } from '@/lib/vistaBloque';

/** Ventana emergente con el detalle de una rutina y el botón para empezarla. */
export default function FichaRutina({
  sesion,
  nivel,
  hecha,
  onCerrar,
}: {
  sesion: Sesion | null;
  nivel: Nivel;
  hecha: boolean;
  onCerrar: () => void;
}) {
  const datos = useMemo(() => {
    if (!sesion) return null;
    const pasos = compilarSesion(sesion, nivel);
    const vistos = new Map<string, MovimientoResuelto>();
    const conteo = new Map<Patron, number>();
    for (const p of pasos)
      if (p.tipo === 'trabajo')
        for (const m of p.movimientos) {
          if (!vistos.has(m.ejercicio.id)) vistos.set(m.ejercicio.id, m);
          const z = patronDe(m.ejercicio.id);
          conteo.set(z, (conteo.get(z) ?? 0) + 1);
        }
    return {
      duracion: formatearDuracion(duracionEstimadaSeg(pasos)),
      ejercicios: [...vistos.values()],
      vistas: sesion.bloques.map((b, i) => vistaBloque(b, i, nivel)),
      zonas: [...conteo.entries()].sort((a, b) => b[1] - a[1]).map(([z]) => z),
    };
  }, [sesion, nivel]);

  if (!sesion || !datos) return <Hoja abierta={false} onCerrar={onCerrar} titulo="">{null}</Hoja>;
  const titulo = sesion.nombre ?? `Rutina ${sesion.letra}`;

  const acciones = (
    <div className="flex gap-3">
      <Boton variante="secundario" onClick={onCerrar} className="px-5">
        Cerrar
      </Boton>
      <Boton href={`/entrenar/${sesion.id}?auto=1`} variante="principal" className="flex-1 gap-3 py-3.5 text-lg">
        <Icono nombre="play" className="h-5 w-5" />
        {hecha ? 'Repetir' : 'Empezar'}
      </Boton>
    </div>
  );

  return (
    <Hoja abierta onCerrar={onCerrar} titulo={titulo} elemento={elementoDe(sesion)} ancho="max-w-[min(88rem,96vw)]">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-10">
        <div className="lg:flex lg:flex-col lg:justify-center">
          <div className="lg:sticky lg:top-8">
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg text-tenue">
              Semana {sesion.semana} · Rutina {sesion.letra}
              {sesion.edicion ? ` · Edición ${sesion.edicion}` : ''}
            </p>
            {hecha ? <Etiqueta tono="listo">Completada</Etiqueta> : null}
          </div>
          <h2 className="mt-1 lejos text-4xl leading-tight lg:text-6xl lg:leading-none">{titulo}</h2>
          <p className="mt-2 text-lg text-tenue lg:mt-3 lg:text-xl">{sesion.resumen}</p>

          <dl className="mt-5 grid grid-cols-3 divide-x divide-borde border-y border-borde lg:mt-7">
            <div className="px-4 py-3">
              <dt className="text-base text-tenue">Duración</dt>
              <dd className="cifras mt-0.5 text-2xl">≈ {datos.duracion}</dd>
            </div>
            <div className="px-4 py-3">
              <dt className="text-base text-tenue">Ejercicios</dt>
              <dd className="cifras mt-0.5 text-2xl">{datos.ejercicios.length}</dd>
            </div>
            <div className="px-4 py-3">
              <dt className="text-base text-tenue">Bloques</dt>
              <dd className="cifras mt-0.5 text-2xl">{sesion.bloques.length}</dd>
            </div>
          </dl>
          <div className="mt-3 text-tenue">
            <Zonas patrones={datos.zonas} />
          </div>

          <div className="mt-8 hidden lg:block">{acciones}</div>
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          {datos.vistas.map((v, i) => (
            <BloqueVista key={i} v={v} i={i} />
          ))}
        </div>

        <div className="lg:hidden">{acciones}</div>
      </div>
    </Hoja>
  );
}
