import type { MovimientoResuelto } from './tipos';

export type Cantidad = {
  /** Lo que va en grande: "4", "10-15", "Máximas". */
  principal: string;
  /** Lo que acompaña al número: "por lado", "reps" o "seg". Vacío si es texto libre. */
  unidad: string;
  /** Aclaración chica: "8 en total". */
  detalle: string;
  esNumero: boolean;
};

/**
 * Cómo se lee la cantidad de un movimiento. Si las repeticiones se reparten entre los
 * dos lados, manda lo que haces con CADA lado y el total queda como aclaración.
 * Entiende las formas en que están escritos los datos: "8 (4/4)", "20 (10I/10D)",
 * "12 (6 por lado)", "10 por lado" y "6 a 10 (por lado)".
 */
export function leerCantidad(m: Pick<MovimientoResuelto, 'reps' | 'segundos'>): Cantidad {
  const texto = m.reps ?? (m.segundos ? String(m.segundos) : '');
  const porLado = (cada: string, total?: string): Cantidad => ({
    principal: cada,
    unidad: 'por lado',
    detalle: total ? `${total} en total` : '',
    esNumero: true,
  });

  const repartido = texto.match(/^(\d+) \((\d+)[ID]?\/(\d+)[ID]?\)$/);
  if (repartido && repartido[2] === repartido[3]) return porLado(repartido[2], repartido[1]);
  const conTotal = texto.match(/^(\d+) \((\d+) por lado\)$/);
  if (conTotal) return porLado(conTotal[2], conTotal[1]);
  const fijo = texto.match(/^(\d+) por lado$/);
  if (fijo) return porLado(fijo[1], String(Number(fijo[1]) * 2));
  const rango = texto.match(/^(\d.*?) \(por lado\)$/);
  if (rango) return porLado(rango[1]);

  const esNumero = /^\d/.test(texto);
  return { principal: texto, unidad: esNumero ? (m.reps ? 'reps' : 'seg') : '', detalle: '', esNumero };
}

/** La cantidad en una línea corta: "4 por lado", "12", "30 s". */
export function textoCantidad(m?: MovimientoResuelto): string {
  if (!m) return '';
  const { principal, unidad } = leerCantidad(m);
  if (unidad === 'por lado') return `${principal} por lado`;
  return unidad === 'seg' ? `${principal} s` : principal;
}
