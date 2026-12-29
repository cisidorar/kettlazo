'use client';

import { ETIQUETA_LADO, TEXTO_IMPLEMENTO, type Lado, type MovimientoResuelto } from '@/lib/tipos';
import { leerCantidad } from '@/lib/cantidad';
import { PATRONES, patronDe } from '@/lib/patrones';
import type { Grupo, VistaBloque } from '@/lib/vistaBloque';
import { Llama, Implemento } from './Piezas';
import EjercicioVisual from './EjercicioVisual';

const mayus = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Si toda la serie usa el mismo lado, se dice una sola vez en el encabezado. */
export function ladoComun(g: Grupo): Lado | undefined {
  const l = g.lineas[0]?.lado;
  if (!l || l === 'ambos') return undefined;
  return g.lineas.every((m) => m.lado === l) ? l : undefined;
}

function Envoltura({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) {
  const base = 'flex w-full items-center gap-3 px-1 py-2.5 text-left';
  if (!onClick) return <div className={base}>{children}</div>;
  return (
    <button type="button" onClick={onClick} className={`${base} transition-colors hover:bg-superficie-alta`}>
      {children}
    </button>
  );
}

function Fila({ m, n, lado, onFicha }: { m: MovimientoResuelto; n?: number; lado?: Lado; onFicha?: (m: MovimientoResuelto) => void }) {
  const { principal, unidad, detalle, esNumero } = leerCantidad(m);
  const patron = patronDe(m.ejercicio.id);
  const impl = TEXTO_IMPLEMENTO[m.ejercicio.implemento];
  return (
    <li>
      <Envoltura
        onClick={onFicha ? () => onFicha(m) : undefined}
      >
        {n ? <span className="tabular w-5 shrink-0 text-center text-base font-bold text-tenue">{n}</span> : null}
        <span className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden sm:h-24 sm:w-24 bg-superficie-alta text-tenue">
          <EjercicioVisual ejercicioId={m.ejercicio.id} lado={lado ?? m.lado} className="h-20 w-20 sm:h-24 sm:w-24" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xl leading-tight font-bold">{m.ejercicio.nombre}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-base text-tenue">
            <span>{PATRONES[patron].etiqueta}</span>
            {m.lado && m.lado !== 'ambos' ? <span>· {ETIQUETA_LADO[m.lado]}</span> : null}
            {detalle ? <span className="tabular">{detalle}</span> : null}
            {impl ? <Implemento simbolo={impl} /> : null}
          </p>
          {m.nota ? <p className="mt-0.5 text-base text-brasa-suave">{m.nota}</p> : null}
        </div>
        {principal ? (
          <div className="shrink-0 text-right">
            <p
              className={`tabular leading-none font-bold ${
                esNumero ? 'text-3xl text-tinta' : 'max-w-28 text-lg text-brasa-suave'
              }`}
            >
              {principal}
            </p>
            {esNumero ? (
              <p className="mt-1 text-base text-tenue">
                {unidad}
              </p>
            ) : null}
          </div>
        ) : null}
      </Envoltura>
    </li>
  );
}

/** Dos series iguales que solo cambian de mano se muestran una vez. */
function unirPorMano(grupos: Grupo[]): { grupo: Grupo; manos: string } | null {
  if (grupos.length !== 2) return null;
  const [a, b] = grupos;
  // El lado viene en cada línea o, en los tabata, solo en el título del grupo.
  const porTitulo = (g: Grupo) => (['derecha', 'izquierda'] as const).find((l) => g.titulo === mayus(ETIQUETA_LADO[l]));
  const [ladoA, ladoB] = [ladoComun(a) ?? porTitulo(a), ladoComun(b) ?? porTitulo(b)];
  if (!ladoA || !ladoB || ladoA === ladoB || a.lineas.length !== b.lineas.length) return null;
  const clave = (m: MovimientoResuelto) => `${m.ejercicio.id} ${m.reps} ${m.segundos} ${m.nota}`;
  if (!a.lineas.every((m, i) => clave(m) === clave(b.lineas[i]))) return null;
  const manos =
    porTitulo(a) && porTitulo(b)
      ? `Primero ${ETIQUETA_LADO[ladoA]}, después ${ETIQUETA_LADO[ladoB]}.`
      : [a, b]
          .map((g, i) => {
            const mano = ETIQUETA_LADO[i ? ladoB : ladoA];
            return g.titulo ? `${g.titulo}: ${mano}.` : `${mayus(mano)}.`;
          })
          .join(' ');
  return {
    grupo: { ...a, titulo: '', lineas: a.lineas.map((m) => ({ ...m, lado: undefined })) },
    manos,
  };
}

export function Serie({
  g,
  onFicha,
  enDosColumnas = false,
}: {
  g: Grupo;
  onFicha?: (m: MovimientoResuelto) => void;
  enDosColumnas?: boolean;
}) {
  const lado = ladoComun(g);
  const ladoTxt = lado ? mayus(ETIQUETA_LADO[lado]) : '';
  const encabezado = [g.titulo, g.titulo === ladoTxt ? '' : ladoTxt].filter(Boolean).join(' · ');
  const lineas = lado ? g.lineas.map((m) => ({ ...m, lado: undefined })) : g.lineas;
  return (
    <section>
      {encabezado ? (
        <h4 className="px-1 pb-1 text-lg font-bold text-brasa">{encabezado}</h4>
      ) : null}
      <ol className={enDosColumnas ? 'grid gap-x-8 lg:grid-cols-2 [&>li]:border-b [&>li]:border-borde' : 'divide-y divide-borde'}>
        {lineas.map((m, i) => (
          <Fila key={i} m={m} lado={lado} n={lineas.length > 1 ? i + 1 : undefined} onFicha={onFicha} />
        ))}
      </ol>
    </section>
  );
}

/** Un bloque de la rutina: encabezado con el ritmo y cada serie como una lista numerada. */
export default function BloqueVista({
  v,
  i,
  onFicha,
  compacto = false,
}: {
  v: VistaBloque;
  i: number;
  onFicha?: (m: MovimientoResuelto) => void;
  compacto?: boolean;
}) {
  const unido = unirPorMano(v.grupos);
  const grupos = unido ? [unido.grupo] : v.grupos;
  const varias = grupos.length > 1 && !compacto;
  const hiper = /hipertrofia/i.test(v.titulo);
  return (
    <article
      className={`p-4 sm:p-5 ${hiper ? 'border-2 border-fuego bg-fuego/[0.06]' : 'bg-superficie'}`}
    >
      <header className="flex items-start gap-3 px-1">
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-lg font-bold ${
            hiper ? 'bg-fuego/15 text-fuego' : 'bg-brasa/15 text-brasa'
          }`}
        >
          {i + 1}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="lejos flex items-center gap-1.5 text-2xl leading-tight">
            {hiper ? <Llama className="h-5 w-5" /> : null}
            {v.titulo}
          </h3>
          <p className="mt-0.5 text-lg text-tenue">{v.subtitulo}</p>
        </div>
      </header>

      <div className={`mt-4 grid gap-3 ${varias ? 'lg:grid-cols-2' : ''}`}>
        {unido ? <p className="px-1 text-lg font-bold text-brasa">{unido.manos}</p> : null}
        {grupos.map((g, j) => (
          <Serie key={j} g={g} onFicha={onFicha} enDosColumnas={grupos.length === 1 && g.lineas.length > 1 && !compacto} />
        ))}
      </div>

      {v.extra ? <p className="mt-3 px-1 text-lg text-tenue">{v.extra}</p> : null}
      {v.nota ? <p className="mt-4 border-t border-borde px-1 pt-3 text-lg leading-snug text-tenue">{v.nota}</p> : null}
    </article>
  );
}
