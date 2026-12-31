# Diseño

## Context

La portada es una página de Next.js con componentes de Regula 1.0.0-beta.0 y sin cabecera. Sigue las normas de Regula, que aquí pesan sobre todo en composición (CPS), color (COL), marca (BRA), movimiento (STA) y contenido (CNT). El contenido ya está cerrado en `content.md`.

## Goals / Non-Goals

**Goals:**

- Que en la primera pantalla se entienda que hay dos trabajos y cómo pasar de uno a otro.
- Que las dos caras se distingan sin romper la marca ni el tema elegido.
- Enseñar trabajo real: capturas de las aplicaciones y la tarea diaria de seguridad.

**Non-Goals:**

- Más páginas, cabecera, blog o currículum.
- Contar incidentes con detalle.
- Animaciones que empiecen solas.

## Decisions

### 1. El recorrido de la página

1. **Primera pantalla.** La marca y los controles arriba. Debajo, «Quién soy» y el interruptor. El interruptor es lo que más pesa después del nombre (CPS-001, CPS-009).
2. **La cara elegida.** Cuatro bloques, en el mismo orden en las dos.
3. **Lo común.** Experiencia, formación, sobre mí y el pie con el contacto.

### 2. La forma de cada bloque

| Bloque | Desarrollo | Ciberseguridad |
| --- | --- | --- |
| Lo que se enseña | Las seis aplicaciones, cada una como lo que es (decisión 5) | Las tres cifras, cada una en su `Card` con el dato que la completa, y después «Hasta dónde llego» |
| Pieza propia | El panel de Regula y la banda de Scaena | «Un día cualquiera», en una banda oscura con una bandeja de alertas inventadas |
| Cómo trabajo | Lista de cuatro, título y una frase, sin iconos | Lista de nueve áreas, con un icono cada una |
| Hechos | No hay | «Cosas que han pasado», en una banda gris, cada línea con su `CheckItem` |
| Con qué | Una fila de `Badge` | Una fila de `Badge` |

Las listas no llevan tarjetas: tres tarjetas de icono, título y frase es justo lo que la receta de portada dice que sobra (CPS-007). Las nueve áreas sí llevan icono, porque son muchas y así se encuentra la que se busca.

Con todas las secciones sobre blanco, la página quedaba sobria y plana. Ahora hay bandas de lado a lado, oscuras o grises, que separan lo importante, y la experiencia y la formación van en dos columnas. Cada sección empieza con un `SectionHeader`, salvo las bandas, que llevan su título dentro. El texto de la primera pantalla mide como mucho el ancho de párrafo de Regula.

### 3. El interruptor

`Tabs` de Regula con dos pestañas y `href`, para que funcione sin JavaScript y cada cara tenga su dirección: `/` y `/?view=security` (`/en?view=security` en inglés). El parámetro va en inglés (LNG-004). La canónica de las dos es la de la portada.

Se descarta `ButtonGroup`, que no dice cuál está elegida a un lector de pantalla, y una ruta aparte, porque no son dos páginas.

Al cambiar, la primera pantalla no se mueve: los bloques ocupan el mismo sitio en las dos caras (CPS-010).

### 4. Cómo se distinguen las dos caras

Se probó la cara de seguridad en blanco y negro, sin tokens de marca. Quedó plana: sin color y sin letra de código (TYP-001 la reserva para código), solo se distinguía por lo que no llevaba. Jotis decidió devolverle el color.

Ahora se distinguen por lo que enseñan y por el fondo de la primera pantalla, que es donde la norma deja poner un patrón (BKG-001): casillas en desarrollo y círculos concéntricos en ciberseguridad. El trazo a mano bajo el nombre es el mismo en las dos.

### 5. Cada aplicación, como lo que es

Se repasaron los 150 componentes de Regula para ver cuáles enseñaban mejor cada aplicación (CPS-005):

- **Regula:** el panel de estadísticas de una web, en un `BrowserFrame` a todo el ancho: cuatro `MetricCard`, una `LineChart` y una `PieChart`, con `ButtonGroup`. Va dentro de `ScaledPreview`: se pinta al ancho de un escritorio y se encoge entero, como una pantalla. Es para mirar, no para tocar, así que lleva siempre `inert`. El periodo cambia solo, que es lo que STA-007 permite en una portada: hay un botón para pararlo, y con movimiento reducido no empieza. Las cifras son inventadas y la página lo dice.
- **Iter, Ornatus y las licencias:** `LinkCard` con su captura en un `LaptopMockup`, una por tema (BKG-003). Una captura no va en `BrowserFrame`.
- **Scaena:** una banda propia a todo el ancho, siempre en oscuro (CMP-010), con una `StreamScene` y un `ChatBox` inventado al lado. En una tarjeta entre las demás rompía la rejilla. Es quieta: la escena va sin cuenta atrás.
- **Mandatum:** `Terminal` con una partida real, sacada del juego con la semilla de ejemplo. Va en español en los dos idiomas, porque el juego está en español.
- Las aplicaciones de la suite llevan su `AppIcon` delante del nombre (BRA-002).

Regula abre a todo el ancho, las tres capturas van en una rejilla, sigue Mandatum y Scaena cierra en su banda.

El diseño está en el lienzo «Portafolio jotis.me», hecho con los mismos componentes.

### 6. Lo que se probó y se quitó

- **Un triaje de alertas inventadas en ciberseguridad.** Parecía un test para niños. Fuera.
- **Una frase bajo el interruptor, distinta en cada cara.** Un segundo subtítulo que cambia no aportaba nada: el interruptor ya dice qué se ve.
- **Poder tocar el panel de Regula.** En el móvil las piezas se apilaban y ocupaban varias pantallas. Encogido entero se entiende de un vistazo.

### 7. Datos

`src/data` tiene `apps.ts` (qué aplicación se enseña y cómo), `faces.ts` (las dos caras y sus herramientas) y `jobs.ts`. Los textos de las dos caras viven en los catálogos de cada idioma, y las frases con datos llevan su hueco (`Desde {year}`, LOC-004).

## Risks / Trade-offs

- **Algo que se mueve solo en la portada** → es una sola pieza, con su botón para pararla, y un test comprueba que con movimiento reducido no arranca.
- **Nombrar a Becall y dar cifras de plantilla** → es decisión de Jotis. No se dice el tamaño del equipo de seguridad ni cómo se conectan las sedes.
- **Capturas que envejecen** → se rehacen con `bun run scripts/capture-apps.ts`.
- **La captura de las licencias nombra a la federación** → Jotis lo ha dado por bueno.
- **Más JavaScript** → el presupuesto de peso de la CI avisa.

## Open Questions

Ninguna.
