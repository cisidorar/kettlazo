import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = 'http://localhost:3000';
const SHOTS = './e2e/capturas';
fs.mkdirSync(SHOTS, { recursive: true });

const ok = [];
const fail = [];
function check(nombre, condicion, detalle = '') {
  (condicion ? ok : fail).push(`${nombre}${detalle ? ` :: ${detalle}` : ''}`);
  console.log(`${condicion ? 'OK  ' : 'FALLA'} ${nombre}${detalle ? ` -> ${detalle}` : ''}`);
}

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  locale: 'es-CL',
});
const page = await ctx.newPage();
const errores = [];
page.on('pageerror', (e) => errores.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errores.push(m.text()));

// reloj falso para poder adelantar el tiempo
await page.clock.install();

// ---------- 1. pantalla inicial ----------
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(300);
const home = await page.textContent('body');
check('home muestra la rutina del día', home.includes('Voluntad de Hierro'));
check('home muestra semana y rutina', home.includes('Semana 1') && home.includes('Rutina A'));
check('home muestra duración estimada', /≈\s*\d+ min/.test(home), home.match(/≈\s*\d+ min/)?.[0]);
check('home muestra contador de entrenamientos', home.includes('Entrenamiento 1 de 16'));
await page.screenshot({ path: `${SHOTS}/1-home.png` });

// nivel pesado
await page.getByRole('button', { name: 'Pesado' }).click();
await page.waitForTimeout(200);

// ---------- 2. portada de la rutina ----------
await page.getByRole('link', { name: 'Empezar' }).click();
await page.waitForURL('**/entrenar/i1-a');
await page.waitForTimeout(400);
const portada = await page.textContent('body');
check('portada lista los bloques', portada.includes('EMOM 21 minutos'));
check('portada respeta el nivel pesado', portada.includes('Pesado') && portada.includes('Dead High Pull'));
await page.screenshot({ path: `${SHOTS}/2-portada.png` });

// ---------- 3. arranca el temporizador ----------
await page.getByRole('button', { name: 'Empezar' }).click();
await page.waitForTimeout(300);
let cuerpo = await page.textContent('body');
check('parte con la preparación', cuerpo.includes('Preparados') && cuerpo.includes('0:10'));
await page.screenshot({ path: `${SHOTS}/3-preparados.png` });

// adelanto 4 s: debería quedar 0:06
await page.clock.runFor(4000);
await page.waitForTimeout(150);
cuerpo = await page.textContent('body');
check('el reloj descuenta', cuerpo.includes('0:06'), cuerpo.match(/\d:\d\d/)?.[0]);

// adelanto el resto: pasa solo al primer minuto de trabajo
await page.clock.runFor(7000);
await page.waitForTimeout(200);
cuerpo = await page.textContent('body');
check('avanza solo al terminar la preparación', cuerpo.includes('Swing') && cuerpo.includes('Trabajo'));
check('muestra el minuto 1 de 21', cuerpo.includes('Minuto 1 de 21'));
check('usa las reps del nivel pesado (9 swings)', cuerpo.includes('9'), cuerpo.match(/Swing[^]{0,40}/)?.[0]);
check('el minuto dura 60 s', cuerpo.includes('1:00') || cuerpo.includes('0:59'));
await page.screenshot({ path: `${SHOTS}/4-trabajo.png` });

// ---------- 4. pausa ----------
await page.clock.runFor(20000);
await page.waitForTimeout(150);
const antesPausa = (await page.textContent('body')).match(/\d:\d\d/)[0];
await page.getByRole('button', { name: 'Pausa' }).click();
await page.clock.runFor(10000);
await page.waitForTimeout(150);
const enPausa = (await page.textContent('body')).match(/\d:\d\d/)[0];
check('la pausa congela el reloj', antesPausa === enPausa, `${antesPausa} -> ${enPausa}`);
await page.getByRole('button', { name: 'Seguir' }).click();
await page.clock.runFor(5000);
await page.waitForTimeout(150);
const trasSeguir = (await page.textContent('body')).match(/\d:\d\d/)[0];
check('al seguir retoma donde quedó', trasSeguir !== enPausa, `${enPausa} -> ${trasSeguir}`);

// ---------- 5. el EMOM completo rota los 3 ejercicios ----------
const secuencia = [];
for (let i = 0; i < 6; i++) {
  await page.clock.runFor(61000);
  await page.waitForTimeout(120);
  const t = await page.textContent('body');
  const m = t.match(/(Swing|Sentadilla con pausa|Dead High Pull)/);
  secuencia.push(m ? m[1] : '?');
}
check(
  'el ciclo rota swing → sentadilla → dead high pull',
  JSON.stringify(secuencia.slice(0, 3)) ===
    JSON.stringify(['Sentadilla con pausa', 'Dead High Pull', 'Swing']),
  secuencia.join(' · '),
);

// ---------- 6. termino y guardo ----------
await page.getByRole('button', { name: 'Terminar entrenamiento' }).click();
await page.waitForTimeout(300);
cuerpo = await page.textContent('body');
check('pantalla final con el tiempo total', cuerpo.includes('Listo') && /\d+:\d\d/.test(cuerpo));
await page.screenshot({ path: `${SHOTS}/5-final.png` });
await page.getByPlaceholder('Nota').fill('prueba automática');
await page.getByRole('button', { name: 'Guardar entrenamiento' }).click();
await page.waitForURL(BASE + '/');
await page.waitForTimeout(400);
cuerpo = await page.textContent('body');
check('la progresión avanza a la rutina B', cuerpo.includes('La Última Conquista'));
check('el contador de entrenamientos sube', cuerpo.includes('Entrenamiento 2 de 16'));
await page.screenshot({ path: `${SHOTS}/6-home-tras-guardar.png` });

// ---------- 7. historial ----------
await page.getByRole('link', { name: 'Historial' }).click();
await page.waitForURL('**/historial');
await page.waitForTimeout(300);
cuerpo = await page.textContent('body');
check('el historial guarda el entrenamiento', cuerpo.includes('Voluntad de Hierro') && cuerpo.includes('prueba automática'));
check('el historial marca el nivel', cuerpo.includes('Pesado'));
await page.screenshot({ path: `${SHOTS}/7-historial.png` });

// ---------- 8. persistencia entre recargas ----------
await page.goto(BASE + '/programa', { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
cuerpo = await page.textContent('body');
check('el programa marca la rutina hecha y la que sigue', cuerpo.includes('Sigue'));
check('el programa lista las 16 rutinas', (cuerpo.match(/Rutina [A-D]/g) || []).length >= 16);
await page.screenshot({ path: `${SHOTS}/8-programa.png` });

// ---------- 9. bloque autoguiado (circuito) ----------
await page.goto(BASE + '/entrenar/i1-c', { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.getByRole('button', { name: 'Empezar' }).click();
await page.waitForTimeout(300);
cuerpo = await page.textContent('body');
check('el circuito arranca autoguiado', cuerpo.includes('Avanzas tú') && cuerpo.includes('Ronda 1 de 3'));
check('muestra el primer ejercicio del circuito', cuerpo.includes('Flexión hindú'));
await page.screenshot({ path: `${SHOTS}/9-autoguiado.png` });
await page.getByRole('button', { name: 'Listo' }).click();
await page.waitForTimeout(200);
cuerpo = await page.textContent('body');
check('el botón Listo avanza al siguiente ejercicio', cuerpo.includes('Toque de hombro'));
// descanso cronometrado entre rondas
for (let i = 0; i < 3; i++) {
  await page.getByRole('button', { name: 'Listo' }).click();
  await page.waitForTimeout(150);
}
cuerpo = await page.textContent('body');
check('entre rondas hay descanso cronometrado', cuerpo.includes('Descanso') && cuerpo.includes('0:45'));
await page.screenshot({ path: `${SHOTS}/10-descanso.png` });

// ---------- 10. prueba de volumen ----------
await page.goto(BASE + '/entrenar/i4-d', { waitUntil: 'networkidle' });
await page.waitForTimeout(300);
await page.getByRole('button', { name: 'Empezar' }).click();
await page.waitForTimeout(200);
await page.clock.runFor(11000);
await page.waitForTimeout(200);
cuerpo = await page.textContent('body');
check('la prueba de volumen dura 10 minutos', cuerpo.includes('10:00') || cuerpo.includes('9:59'));
check('avisa que hay que anotar el volumen', cuerpo.includes('Anota el peso'));
await page.getByRole('button', { name: 'Terminar entrenamiento' }).click();
await page.waitForTimeout(300);
await page.getByPlaceholder('peso kg').fill('16');
await page.getByPlaceholder('reps').fill('100');
await page.waitForTimeout(200);
cuerpo = await page.textContent('body');
check('calcula peso × reps', cuerpo.includes('1.600 kg') || cuerpo.includes('1,600 kg'), cuerpo.match(/=\s*[\d.,]+ kg/)?.[0]);
await page.screenshot({ path: `${SHOTS}/11-volumen.png` });

check('sin errores de JavaScript', errores.length === 0, errores.slice(0, 3).join(' | '));

await browser.close();
console.log(`\n${ok.length} ok, ${fail.length} fallas`);
if (fail.length) {
  console.log('FALLAS:\n' + fail.map((f) => ' - ' + f).join('\n'));
  process.exit(1);
}
