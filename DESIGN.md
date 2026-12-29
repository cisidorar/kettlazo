---
name: Kettlazo
description: Entrenamiento con kettlebell que se lee a tres metros, ordenado por los cuatro elementos.
colors:
  fondo: "#12263f"
  hondo: "#0c1b2e"
  superficie: "#1c3654"
  seleccion: "#2b557a"
  linea: "#7f9ab3"
  tinta: "#f1eddf"
  tenue: "#b4c6d6"
  brasa: "#a9dde8"
  lleno: "#2b5f87"
  agua: "#a9dde8"
  tierra: "#c9db98"
  fuego: "#f9b08a"
  aire: "#f6dd9c"
  alerta: "#f0d48a"
  salida: "#f09a72"
  listo: "#7dd87d"
typography:
  display:
    fontFamily: "Federo, Barlow Semi Condensed, system-ui, sans-serif"
    fontSize: "6rem"
    lineHeight: 0.95
  body:
    fontFamily: "Alegreya Sans, Archivo Variable, system-ui, sans-serif"
    fontSize: "1.25rem"
    lineHeight: 1.4
rounded:
  none: "0"
  full: "9999px"
components:
  button-primary:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.hondo}"
    rounded: "{rounded.none}"
  button-secondary:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.none}"
---

# Normas de diseño de Kettlazo

## Overview

**La idea: cada semana es un ciclo de cuatro elementos.** Cuatro rutinas, cuatro elementos, siempre en el mismo orden. Cada elemento es un lugar: la pantalla entera se muda con él.

La escena de uso manda: un computador sobre una mesa, mirado a 2 o 3 metros, con las manos ocupadas. Ante cualquier duda gana lo que se lee de lejos y lo que ahorra volver al teclado.

Toda pantalla de uso tiene dos mitades separadas por un borde de papel rasgado: a la izquierda se lee y se decide, a la derecha está el lugar con la figura.

## Colors

| Rutina | Elemento | Lugar | Panel | Acento |
| --- | --- | --- | --- | --- |
| A | Agua | ciudad de hielo | azul marino | celeste |
| B | Tierra | patio entre montañas | verde bosque | verde claro |
| C | Fuego | templo al atardecer | ciruela | durazno |
| D | Aire | templo entre nubes | azul violeta | dorado |

Las cuatro paletas están en `app/globals.css` (`[data-elemento]`). Los componentes solo conocen los nombres: `fondo`, `hondo`, `superficie`, `borde`, `tenue`, `brasa` (acento) y `lleno` (el líquido del reloj). `tinta`, el crema, es igual en las cuatro.

- El color dice **qué rutina** es. **Qué hacer ahora** lo dicen el título y el reloj, que se invierte en el descanso: claro con números oscuros.
- `listo` significa completado. `alerta`, un aviso que pide actuar.
- El color nunca va solo: lo acompaña un nombre, un icono o una posición.

## Typography

- **Títulos (`.lejos`)**: Federo. Rutina, ejercicio, qué sigue.
- **Todo lo demás**: Alegreya Sans. Los números grandes van muy gruesos y de ancho fijo (`.cifras`).
- Sin mayúsculas sostenidas ni etiquetas espaciadas.

| Se lee | Qué | Tamaño mínimo |
| --- | --- | --- |
| A 3 m | reloj, ejercicio, cantidad | 3rem |
| A 2 m | qué sigue, indicaciones, minuto | 1.25rem |
| De cerca | botones, atajos | 1.125rem |

En monitores grandes el temporizador completo crece 19 %.

## Layout

- **Portada:** qué toca, qué peso, Empezar, lo que harás, la semana. Empezar se ve sin desplazarse desde 1366 × 700.
- **Prepárate:** sin figura; el reloj va grande al centro de la escena.
- **Temporizador:** dónde vas, qué haces, cuánto, el reloj, qué sigue, tres botones. Nada cambia de lugar entre trabajo y descanso.
- En pantallas bajas (variante `bajo`) se reducen márgenes, no el contenido.
- En el celular la escena va al final.
- Todo lo que se toca mide al menos 44 px.

## Elevation & Depth

Sin sombras en la interfaz. La profundidad está en la escena.

## Shapes

Papel recortado: esquinas rectas. Solo el reloj, la marca y las piezas redondas por naturaleza son círculos. El borde rasgado va solo en tres lugares: la unión con la escena, Empezar y los pop ups.

## Components

- **Escena** (`Escena.tsx`): el lugar de cada elemento.
- **Figura** (`Figura.tsx`): el render sobre el piso, con la sombra que dibuja la app. Si hay varios ejercicios se turnan. Mientras entrenas, cada video se repite las veces que pide el paso (por lado: una mano y luego la otra), vuelve a empezar la lista hasta que acaba el tiempo y se detiene en pausa; en la preparación y el descanso corre sin contar. Las mantenciones isométricas usan una imagen quieta y cuentan segundos. Sobre la escena no va texto: en la lista del panel, el ejercicio que muestra el video va en grande y los demás en chico. Sin render, muestra un aviso y el acceso a "Ver técnica".
- **Reloj** (`Reloj.tsx`): un círculo lleno del elemento que se vacía con el tiempo.
- **Avance:** una barra por paso, agrupadas por vuelta.
- **Semana** (`CicloSemana.tsx`): las cuatro rutinas; la de hoy va llena con el acento.

**Movimiento.** Se anima para avisar o para ubicar, no para adornar.

| Momento | Movimiento | Duración |
| --- | --- | --- |
| Cambio de paso | ola de color | 700 ms |
| Últimos 3 segundos | el número late | 250 ms |
| Tiempo en marcha | la superficie del reloj corre | continuo |
| Ventanas | entra con fundido, sube 12 px y escala desde 0.98; sale al revés | 220 ms / 150 ms |
| Paso nuevo | el ejercicio aparece subiendo 10 px | 260 ms |
| Cambio de escena | fundido del fondo | 350 ms |
| Terminar | se encienden los cuatro arcos | 400 ms cada uno |

Solo se animan `transform` y `opacity`. Con "reducir movimiento" quedan los fundidos.

### Fondos

Cuadrados, de 1254 px o más, en `public/escenas/<elemento>.webp`. El tercio central del piso queda vacío: ahí se para la figura. La luz viene de arriba.

### Animaciones de los ejercicios

| Qué | Norma |
| --- | --- |
| Fondo | transparente (canal alfa) |
| Entrega | secuencia PNG con transparencia o ProRes 4444 |
| Tamaño | 800 × 800 o más, 24 cuadros por segundo |
| Sombra | ninguna: la dibuja la app |
| Luz | neutra, desde arriba, la misma en todos |
| Cámara | la misma distancia y altura siempre, a la altura del pecho |
| Pies | en la misma línea, al 97 % del alto |
| Aire | 4 % arriba, contando la kettlebell en su punto más alto |
| Loop | empieza y termina en la misma pose, una repetición por pasada |
| Mano | si es a una mano, un video por lado |

La app usa dos archivos por render, `.webm` (VP9) y `.mov` (HEVC para Safari y la app de Mac), en `public/figuras`. Se activan agregando su nombre en `lib/figuras.ts`.

### Hipertrofia

Es el único momento que rompe la paleta del elemento: `data-intenso` en el temporizador pinta todo de rojo y tiñe el fondo de la escena (la figura no). Al entrar al bloque hay un estallido rojo de 1,8 s con la llama, una sola vez, y suena un "fuaaaa" sintetizado (respeta "Sonido: no").

## Botones

| Tipo | Clase | Cuándo |
| --- | --- | --- |
| Principal | `btn--principal` | la acción de la pantalla; solo uno |
| Reanudar | `btn--seguir` | volver de una pausa |
| Secundario | `btn` | anterior, siguiente |
| Contorno | `btn--contorno` | ajustes: sonido, +15 segundos |
| Salida | `btn--salida` | salir, borrar, no guardar |

Tamaños: `btn--chico` (48 px), normal (60 px), `btn--grande` (88 px). Cada uno tiene hover, presionado, foco y desactivado. Empezar usa `btn--empezar`: como el recorte esconde el contorno, el foco cambia el relleno.

## Pop ups y avisos

| Situación | Usar |
| --- | --- |
| Algo irreversible: salir, borrar | pop up de confirmación |
| Ver técnica, plan de una rutina | pop up |
| Algo que pasa durante el ejercicio | aviso breve (`.aviso`), nunca un pop up |

- El pop up es papel lino con borde rasgado arriba (`.popup`); dentro, los colores se invierten solos.
- La opción segura va primero y recibe el foco: "Seguir entrenando", nunca "Terminar".
- Mientras hay un pop up abierto, el temporizador se detiene.
- El aviso va abajo al centro y usa `role="status"`. Se cierra a los 4 segundos, salvo que pida una acción.
- Entrada de 220 ms subiendo 12 px, salida de 150 ms.

## Do's and Don'ts

**Sí**
- Probar cada pantalla con el nombre más largo, con 1 y con 10 ejercicios, y a 1366 × 700.
- Mirarla desde 3 metros antes de darla por buena.

**No**
- Poner texto directo sobre un fondo ilustrado: siempre sobre el color del panel.
- Texto con degradé, brillos o vidrio esmerilado.
- Tarjetas dentro de tarjetas.
- Mover un dato que se está leyendo.

## Pendiente

- Renders: hay 21 en `public/figuras`; el resto de los ejercicios muestra el aviso.
- `empuje-mesero`: la kettlebell queda al lado contrario que en los otros videos `-derecha`; confirmar la mano.
- `jalon-alto`: revisar la técnica; el codo casi no se dobla y parece elevación lateral.
- `remo`: la cámara está más cerca que en los demás.
- `sentadilla-rack`: el video trae texto y un símbolo de prohibido del original.
- Transparencia del `.mov`: verificada el archivo; sin probar en Safari ni en la app de Mac.
