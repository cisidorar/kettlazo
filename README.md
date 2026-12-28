# Kettlazo

App web para entrenar con kettlebell: al abrirla muestra la rutina que toca hoy
y un temporizador que va cantando los intervalos. Contenido inicial: el programa
**La Forja** (Bells and Gains). El programa activo son 6 semanas elegidas (`SEMANAS_ELEGIDAS` en
`data/programas/la-forja-iniciacion.ts`); las demás quedan transcritas y fuera de la vista.

## Correr el proyecto

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # tests del compilador
npm run build
```

## La idea de fondo

El programa es **contenido, no código**. Una sesión es una lista de bloques y el
compilador (`lib/compilador.ts`) traduce cualquier bloque a una lista plana de
pasos; el runner solo sabe de pasos. Agregar el mes 2, o un programa distinto, es
escribir un archivo de datos.

Hay cinco tipos de bloque y entre todos cubren las ocho estructuras del mes 1:

| Bloque | Cubre |
| --- | --- |
| `emom` | EMOM clásico, EMOM de impares/pares por mano, y minutos de 30 s trabajo / 30 s descanso |
| `tabata` | intervalos cortos rotando ejercicios |
| `circuito` | circuitos, supersets y complexes (rondas iguales) |
| `rondas_variables` | escalera 1→10→1 y circuito descendente (reps distintas por ronda) |
| `amrap_volumen` | prueba de volumen: peso × reps con el reloj corriendo |

Cada paso es `cronometrado` (la app avanza sola) o `autoguiado` (avanzas tú con
un botón). Esa distinción es lo único que el runner necesita saber.

```
app/                 pantallas: hoy, entrenar/[sesionId], programa, historial
components/Runner    la pantalla de ejecución
DESIGN.md            normas de diseño: color, tipografía, movimiento
lib/tipos.ts         modelo de datos
lib/compilador.ts    bloques -> pasos
lib/useRunner.ts     el motor del temporizador
lib/progreso.ts      nivel, historial y progresión (localStorage)
data/programas/      los programas
```

## Agregar un programa nuevo

1. Copiar `data/programas/la-forja-iniciacion.ts` como base.
2. Agregar al catálogo (`data/ejercicios.ts`) los ejercicios que falten.
3. Apuntar `PROGRAMA_ACTUAL` al programa nuevo.
4. `npm test` valida que todo compile, que los ejercicios existan y que cada
   bloque EMOM dure exactamente los minutos que declara.

## Detalles que importan en el celular

- El reloj se calcula contra un timestamp de fin y se re-sincroniza en cada tick:
  `setInterval` acumula desfase y se congela en segundo plano.
- El `AudioContext` se despierta con el botón *Empezar*, porque iOS no deja
  crearlo sin un gesto del usuario.
- Wake Lock mantiene la pantalla encendida durante el entrenamiento.
- Es una PWA instalable; el progreso vive en el navegador de ese dispositivo.

## Supuestos sobre el PDF

- **Tabata**: 8 intervalos de 20 s con 10 s de descanso (4 minutos exactos).
- **Semana 2, rutina D**: la ronda 1 va con remos y toques de hombro y
  desde la ronda 2 con flexiones y piernas sobre kettlebell, tal como aparece.
- **Semana 1, rutina A**: las sentadillas con pausa quedan en 12 en mediano y en
  pesado, tal como aparece.
- **"Descanso según necesidad"**: paso autoguiado con un descanso de 45 s que se
  puede cortar.

## Pruebas

`npm test` corre los tests del compilador. `e2e/runner.mjs` es una prueba de punta
a punta del temporizador con Playwright (reloj simulado: pausa, avance automático,
rotación del ciclo, guardado e historial):

```bash
npm i -D playwright
npm run build && npm run start &
node e2e/runner.mjs
```
