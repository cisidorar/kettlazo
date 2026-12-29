import { describe, expect, it } from 'vitest';
import { guionDe } from './repeticiones';
import type { Lado } from './tipos';

const conLados = (id: string, lado?: Lado) => `${id}-${lado === 'izquierda' ? 'izquierda' : 'derecha'}`;
const unSoloVideo = (id: string) => id;
const veces = (reps: string, video = unSoloVideo, id = 'swing', lado?: Lado) =>
  guionDe([{ id, nombre: id, reps, lado }], video).map((t) => [t.src, t.veces]);

describe('guion de videos', () => {
  it('cuenta las repeticiones que pide el paso', () => {
    expect(veces('5')).toEqual([['swing', 5]]);
  });
  it('de un rango toma el mínimo', () => {
    expect(veces('6 a 10')).toEqual([['swing', 6]]);
    expect(veces('10-15')).toEqual([['swing', 10]]);
  });
  it('por lado sin mano fija: una mano y después la otra', () => {
    expect(veces('8 (4/4)', conLados, 'remo')).toEqual([
      ['remo-derecha', 4],
      ['remo-izquierda', 4],
    ]);
  });
  it('por lado con un solo video: el doble', () => {
    expect(veces('10 por lado', unSoloVideo, 'flexion')).toEqual([['flexion', 20]]);
  });
  it('con la mano fija cuenta solo ese lado', () => {
    expect(veces('5', conLados, 'remo', 'izquierda')).toEqual([['remo-izquierda', 5]]);
  });
  it('toque de hombro trae dos repeticiones por pasada', () => {
    expect(veces('8', unSoloVideo, 'toque-hombro')).toEqual([['toque-hombro', 4]]);
  });
  it('una mantención cuenta segundos', () => {
    const fija = () => '/figuras/iso-curl.png';
    expect(guionDe([{ id: 'iso-curl', nombre: 'x', segundos: 8 }], fija)[0].veces).toBe(8);
    expect(guionDe([{ id: 'iso-curl', nombre: 'x', reps: '8' }], fija)[0].veces).toBe(8);
  });
  it('sin número no cuenta', () => {
    expect(veces('Máximas')).toEqual([['swing', null]]);
    expect(veces('3 · 2 · 1')).toEqual([['swing', null]]);
  });
});
