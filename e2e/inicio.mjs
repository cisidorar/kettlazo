import { chromium } from 'playwright';
const BASE = 'http://localhost:3000';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const ok = [], fail = [];
const check = (n, c, d = '') => { (c ? ok : fail).push(n); console.log(`${c ? 'OK  ' : 'FALLA'} ${n}${d ? ' -> ' + d : ''}`); };

const ids = ['i1-a','i1-b','i1-c','i1-d','i2-a','i2-b','i2-c','i2-d','i3-a','i3-b','i3-c','i3-d','i4-a'];
const historial = (n) => ids.slice(0, n).reverse().map((id, k) => ({
  sesionId: id, fecha: new Date(Date.now() - k * 86400000).toISOString(), nivel: 'mediano', duracionSeg: 1300,
}));
const estado = (n, nivel = 'mediano') => JSON.stringify({ nivel, sonido: true, historial: historial(n) });

async function abrir(w, h, n, nivel) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: 'es-CL' });
  await ctx.addInitScript(([k, v]) => { try { if (!localStorage.getItem(k)) localStorage.setItem(k, v); } catch {} }, ['kettlazo:v1', estado(n, nivel)]);
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(BASE, { waitUntil: 'networkidle' }); await p.waitForTimeout(400);
  return { p, errs, ctx };
}

// Tabata + circuito (siguiente: i2-a) en escritorio
{ const { p, errs, ctx } = await abrir(1440, 900, 4);
  const t = await p.textContent('body');
  check('progreso: la rutina de hoy es El Demonio Carmesí', t.includes('El Demonio Carmesí'));
  check('tabata: 8 intervalos 20 s / 10 s', t.includes('8 intervalos') && t.includes('20 s / 10 s'));
  check('tabata: lista la rotación con manos', /mano derecha/i.test(t) && /mano izquierda/i.test(t));
  check('circuito: 4 rondas con descanso', t.includes('4 rondas'));
  check('mapa: 4 rutinas marcadas como hechas', (await p.locator('a:has-text("✓")').count()) === 4, String(await p.locator('a:has-text("✓")').count()));
  await p.screenshot({ path: './e2e/capturas/d-tabata.png', fullPage: true });

  // atajos de teclado
  await p.keyboard.press('3'); await p.waitForTimeout(200);
  check('tecla 3 cambia a peso pesado', (await p.getByRole('button', { name: 'Pesado' }).getAttribute('aria-pressed')) === 'true');
  await p.keyboard.press('1'); await p.waitForTimeout(200);
  check('tecla 1 cambia a peso liviano', (await p.getByRole('button', { name: 'Liviano' }).getAttribute('aria-pressed')) === 'true');
  await p.keyboard.press('Enter');
  await p.waitForURL('**/entrenar/i2-a', { timeout: 5000 }).then(() => check('Enter abre la rutina de hoy', true)).catch(() => check('Enter abre la rutina de hoy', false, p.url()));
  check('sin errores JS (tabata)', errs.length === 0, errs.join('|'));
  await ctx.close(); }

// clic en una celda del mapa abre esa rutina
{ const { p, ctx } = await abrir(1440, 900, 2);
  await p.locator('a[title^="Semana 3 · Rutina A"]').click();
  await p.waitForURL('**/entrenar/i3-a', { timeout: 5000 }).then(() => check('clic en el mapa abre esa rutina', true)).catch(() => check('clic en el mapa abre esa rutina', false, p.url()));
  await ctx.close(); }

// Enter no debe pisar un botón enfocado (Sonido)
{ const { p, ctx } = await abrir(1440, 900, 0);
  await p.getByRole('button', { name: /Sonido/ }).focus();
  await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  check('Enter sobre un botón no navega', new URL(p.url()).pathname === '/', p.url());
  check('…y ese botón sí alterna el sonido', (await p.textContent('body')).includes('Silencio'));
  await ctx.close(); }

// escalera (siguiente: i4-a)
{ const { p, errs, ctx } = await abrir(1440, 900, 12);
  const t = await p.textContent('body');
  check('escalera: 19 rondas con reps que cambian', t.includes('19 rondas') && t.includes('las repeticiones cambian'));
  check('escalera: muestra "+ 18 rondas más"', t.includes('+ 18 rondas más'));
  await p.screenshot({ path: './e2e/capturas/d-escalera.png', fullPage: true });
  check('sin errores JS (escalera)', errs.length === 0, errs.join('|')); await ctx.close(); }

// prueba de volumen (siguiente: i4-d) y rutina C de 3 circuitos
{ const { p, ctx } = await abrir(1440, 900, 2);
  const t = await p.textContent('body');
  check('rutina C: muestra los tres circuitos', t.includes('Circuito 1') && t.includes('Circuito 2') && t.includes('Circuito 3'));
  await p.screenshot({ path: './e2e/capturas/d-circuitos.png', fullPage: true }); await ctx.close(); }

// móvil
{ const { p, ctx } = await abrir(390, 844, 0);
  const desborde = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  check('móvil: sin scroll horizontal', !desborde);
  await p.screenshot({ path: './e2e/capturas/d-movil.png', fullPage: true }); await ctx.close(); }

// tablet
{ const { p, ctx } = await abrir(820, 1100, 0);
  const desborde = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  check('tablet: sin scroll horizontal', !desborde);
  await p.screenshot({ path: './e2e/capturas/d-tablet.png', fullPage: true }); await ctx.close(); }

// pantalla grande
{ const { p, ctx } = await abrir(1920, 1080, 0);
  await p.screenshot({ path: './e2e/capturas/d-1920.png', fullPage: true }); await ctx.close(); }

await b.close();
console.log(`\n${ok.length} ok, ${fail.length} fallas`); if (fail.length) process.exit(1);
