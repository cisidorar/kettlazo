import { describe, expect, it } from 'vitest';
import { leerCantidad } from './cantidad';
import { resolverMovimiento } from './compilador';
import { PROGRAMA_ACTUAL } from '@/data/programas/la-forja-iniciacion';

describe('cantidad por lado', () => {
  it.each([
    ['8 (4/4)', '4', '8 en total'],
    ['20 (10I/10D)', '10', '20 en total'],
    ['12 (6 por lado)', '6', '12 en total'],
    ['10 por lado', '10', '20 en total'],
    ['6 a 10 (por lado)', '6 a 10', ''],
  ])('%s se lee por lado', (reps, principal, detalle) => {
    expect(leerCantidad({ reps })).toEqual({ principal, unidad: 'por lado', detalle, esNumero: true });
  });

  it('lo demás queda igual', () => {
    expect(leerCantidad({ reps: '12' })).toMatchObject({ principal: '12', unidad: 'reps' });
    expect(leerCantidad({ reps: '10-15' })).toMatchObject({ principal: '10-15', unidad: 'reps' });
    expect(leerCantidad({ reps: 'Máximas' })).toMatchObject({ principal: 'Máximas', unidad: '' });
    expect(leerCantidad({ segundos: 30 })).toMatchObject({ principal: '30', unidad: 'seg' });
  });

  it('los jalones altos de Voluntad de Hierro van por lado en los tres pesos', () => {
    const b = PROGRAMA_ACTUAL.sesiones.find((s) => s.id === 'i1-a')!.bloques[0];
    if (b.tipo !== 'emom') throw new Error('debería ser un EMOM');
    const jalon = b.ciclo[2].movimientos[0];
    const leido = (['liviano', 'mediano', 'pesado'] as const).map((n) => leerCantidad(resolverMovimiento(jalon, n)));
    expect(leido.map((c) => [c.principal, c.unidad])).toEqual([['5', 'por lado'], ['4', 'por lado'], ['3', 'por lado']]);
  });
});
