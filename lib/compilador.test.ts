import { describe, expect, it } from 'vitest';
import { PROGRAMA_ACTUAL, TODAS_LAS_RUTINAS } from '@/data/programas/la-forja-iniciacion';
import { existeEjercicio } from '@/data/ejercicios';
import { NIVELES, type Nivel, type Paso } from './tipos';
import { compilarSesion, duracionEstimadaSeg, resolverReps, SEG_PREPARACION } from './compilador';

const sesion = (id: string) => {
  const s = TODAS_LAS_RUTINAS.find((x) => x.id === id);
  if (!s) throw new Error(`no existe la sesión ${id}`);
  return s;
};

const trabajo = (pasos: Paso[]) => pasos.filter((p) => p.tipo === 'trabajo');
const descanso = (pasos: Paso[]) => pasos.filter((p) => p.tipo === 'descanso');

describe('programa', () => {
  it('tiene las 6 semanas elegidas, 4 rutinas por semana', () => {
    expect(PROGRAMA_ACTUAL.sesiones).toHaveLength(24);
    for (const semana of [1, 2, 3, 4, 5, 6]) {
      const s = PROGRAMA_ACTUAL.sesiones.filter((x) => x.semana === semana);
      expect(s.map((x) => x.letra)).toEqual(['A', 'B', 'C', 'D']);
    }
  });

  it('solo usa ejercicios del catálogo', () => {
    for (const s of TODAS_LAS_RUTINAS) {
      for (const b of s.bloques) {
        const movs =
          b.tipo === 'emom'
            ? b.ciclo.flatMap((c) => c.movimientos)
            : b.tipo === 'tabata'
              ? b.rotacion
              : b.tipo === 'circuito'
                ? b.movimientos
                : b.tipo === 'rondas_variables'
                  ? b.rondas.flatMap((r) => r.movimientos)
                  : [b.movimiento];
        for (const m of movs) {
          expect(existeEjercicio(m.ejercicio), `${s.id}: ${m.ejercicio}`).toBe(true);
        }
      }
    }
  });
});

describe('EMOM', () => {
  it('Voluntad de Hierro son 21 minutos exactos, 7 vueltas de 3', () => {
    const pasos = compilarSesion(sesion('i1-a'), 'mediano');
    const t = trabajo(pasos);
    expect(t).toHaveLength(21);
    expect(t.every((p) => p.duracionSeg === 60)).toBe(true);
    expect(descanso(pasos)).toHaveLength(0);

    const nombres = t.map((p) => p.movimientos[0].ejercicio.nombre);
    expect(nombres.slice(0, 4)).toEqual(['Swing', 'Sentadilla con pausa', 'Jalón alto', 'Swing']);
    expect(nombres[20]).toBe('Jalón alto');
    expect(t[0].contexto).toContain('vuelta 1 de 7');
    expect(t[20].contexto).toContain('vuelta 7 de 7');
  });

  it('respeta las repeticiones de cada nivel', () => {
    const reps = (nivel: Nivel) =>
      trabajo(compilarSesion(sesion('i1-a'), nivel))[0].movimientos[0].reps;
    expect(reps('liviano')).toBe('15');
    expect(reps('mediano')).toBe('12');
    expect(reps('pesado')).toBe('9');
  });

  it('el minuto por tiempo de la rutina D parte el minuto en 30/30', () => {
    const pasos = compilarSesion(sesion('i1-d'), 'mediano');
    expect(trabajo(pasos)).toHaveLength(21);
    const escaladas = trabajo(pasos).filter(
      (p) => p.movimientos[0].ejercicio.id === 'escalada-montana',
    );
    expect(escaladas).toHaveLength(7);
    expect(escaladas.every((p) => p.duracionSeg === 30)).toBe(true);
    expect(descanso(pasos)).toHaveLength(7);
    expect(descanso(pasos).every((p) => p.duracionSeg === 30)).toBe(true);
  });

  it('un EMOM de 30/30 da 20 minutos de trabajo y descanso alternados', () => {
    const pasos = compilarSesion(sesion('i2-c'), 'mediano');
    expect(trabajo(pasos)).toHaveLength(20);
    expect(descanso(pasos)).toHaveLength(20);
    expect(trabajo(pasos).every((p) => p.duracionSeg === 30)).toBe(true);
  });

  it('alterna impares y pares con la mano contraria', () => {
    const t = trabajo(compilarSesion(sesion('i1-b'), 'mediano'));
    const emom = t.filter((p) => p.bloqueIdx === 0);
    expect(emom).toHaveLength(18);
    expect(emom[0].movimientos.map((m) => m.lado)).toEqual(Array(4).fill('derecha'));
    expect(emom[1].movimientos.map((m) => m.lado)).toEqual(Array(4).fill('izquierda'));
    expect(emom[0].movimientos.map((m) => m.reps)).toEqual(['5', '4', '3', '2']);
  });
});

describe('Tabata', () => {
  it('son 8 intervalos de 20 s con 10 s de descanso = 4 minutos', () => {
    const pasos = compilarSesion(sesion('i2-a'), 'mediano').filter((p) => p.bloqueIdx === 0);
    const t = trabajo(pasos);
    const d = descanso(pasos);
    expect(t).toHaveLength(8);
    expect(d).toHaveLength(8);
    const total = [...t, ...d].reduce((n, p) => n + (p.duracionSeg ?? 0), 0);
    expect(total).toBe(240);
    expect(t.map((p) => p.movimientos[0].lado).slice(0, 5)).toEqual([
      'derecha',
      'derecha',
      'derecha',
      'derecha',
      'izquierda',
    ]);
  });
});

describe('circuitos y rondas variables', () => {
  it('el circuito descendente baja las repeticiones ronda a ronda', () => {
    const t = trabajo(compilarSesion(sesion('i2-d'), 'mediano'));
    // Una ronda completa es un solo paso: se marca "Listo" al soltar la kettlebell.
    expect(t).toHaveLength(6);
    expect(t.every((p) => p.movimientos.length === 4 && p.modo === 'autoguiado')).toBe(true);
    const swings = t; // el primer movimiento de cada ronda es el jalón alto (antes swing a snatch)
    expect(swings.every((p) => p.movimientos[0].ejercicio.id === 'jalon-alto')).toBe(true);
    expect(swings.map((p) => p.movimientos[0].reps)).toEqual([
      '12 (6/6)',
      '10 (5/5)',
      '8 (4/4)',
      '6 (3/3)',
      '4 (2/2)',
      '2 (1/1)',
    ]);
  });

  it('los circuitos meten descanso entre rondas pero no al final', () => {
    const bonus = compilarSesion(sesion('i1-b'), 'mediano').filter((p) => p.bloqueIdx === 1);
    expect(trabajo(bonus)).toHaveLength(3); // un paso por ronda
    expect(trabajo(bonus).every((p) => p.movimientos.length === 3)).toBe(true);
    expect(descanso(bonus)).toHaveLength(2);
    expect(bonus[bonus.length - 1].tipo).toBe('trabajo');
  });
});

describe('invariantes de todas las rutinas', () => {
  it.each(TODAS_LAS_RUTINAS.map((s) => [s.id, s] as const))(
    '%s compila en los tres niveles',
    (_id, s) => {
      for (const nivel of NIVELES) {
        const pasos = compilarSesion(s, nivel);
        expect(pasos.length).toBeGreaterThan(0);
        expect(new Set(pasos.map((p) => p.id)).size).toBe(pasos.length);

        for (const p of trabajo(pasos)) {
          expect(p.movimientos.length, `${s.id} sin movimientos`).toBeGreaterThan(0);
          for (const m of p.movimientos) {
            expect(
              m.reps !== undefined || m.segundos !== undefined,
              `${s.id}: ${m.ejercicio.nombre} sin reps ni segundos en nivel ${nivel}`,
            ).toBe(true);
          }
          if (p.modo === 'cronometrado') expect(p.duracionSeg).toBeGreaterThan(0);
        }
        expect(duracionEstimadaSeg(pasos)).toBeGreaterThan(0);
      }
    },
  );

  it('cada bloque EMOM dura exactamente los minutos que declara', () => {
    for (const s of TODAS_LAS_RUTINAS) {
      s.bloques.forEach((b, idx) => {
        if (b.tipo !== 'emom') return;
        const pasos = compilarSesion(s, 'mediano').filter(
          (p) => p.bloqueIdx === idx && p.tipo !== 'preparacion',
        );
        const total = pasos.reduce((n, p) => n + (p.duracionSeg ?? 0), 0);
        expect(total, `${s.id} bloque ${idx}`).toBe(b.minutos * 60);
      });
    }
  });
});

describe('resolverReps', () => {
  it('acepta número, texto y tabla por nivel', () => {
    expect(resolverReps(12, 'pesado')).toBe('12');
    expect(resolverReps('10-15', 'liviano')).toBe('10-15');
    expect(resolverReps({ liviano: 20, mediano: 16, pesado: '8 (4/4)' }, 'pesado')).toBe('8 (4/4)');
    expect(resolverReps(undefined, 'mediano')).toBeUndefined();
  });
});

describe('duración estimada', () => {
  it('lo cronometrado es exacto: un EMOM de 21 min son 21 min más la cuenta previa', () => {
    const pasos = compilarSesion(sesion('i1-a'), 'mediano');
    expect(duracionEstimadaSeg(pasos)).toBe(21 * 60 + SEG_PREPARACION);
  });

  it('ninguna sesión estima menos de 10 ni más de 60 minutos', () => {
    for (const s of TODAS_LAS_RUTINAS) {
      const min = duracionEstimadaSeg(compilarSesion(s, 'mediano')) / 60;
      expect(min, s.id).toBeGreaterThan(10);
      expect(min, s.id).toBeLessThan(60);
    }
  });
});

describe('cadencia (Bring Sally Up)', () => {
  it('30 repeticiones en bloques de 8, 5, 5 y 12, bajando y subiendo', () => {
    const pasos = compilarSesion(sesion('e173-b'), 'mediano');
    const paso = pasos.find((p) => p.cadencia);
    expect(paso?.cadencia?.totalReps).toBe(30);
    const fases = paso!.cadencia!.fases;
    expect(fases.filter((f) => f.fase === 'abajo')).toHaveLength(30);
    expect(fases.filter((f) => f.fase === 'arriba')).toHaveLength(30);
    expect(fases.filter((f) => f.fase === 'respiro')).toHaveLength(3);
    expect(paso!.duracionSeg).toBe(30 * 6 + 3 * 8);
  });
});
