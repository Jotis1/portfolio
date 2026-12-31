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

1. **Primera pantalla.** La marca y los controles arriba. Debajo, «Quién soy», el interruptor y la frase de la cara elegida. El interruptor es lo que más pesa después del nombre (CPS-001, CPS-009).
2. **La cara elegida.** Cuatro bloques, en el mismo orden en las dos.
3. **Lo común.** Experiencia, formación, sobre mí y el pie con el contacto.

### 2. La forma de cada bloque

| Bloque | Desarrollo | Ciberseguridad |
| --- | --- | --- |
| Lo que se enseña | Las seis aplicaciones, cada una como lo que es (decisión 5) | Las tres cifras en grande, y después «Hasta dónde llego» y «Un día cualquiera» |
| Pieza propia | La muestra de Regula | El triaje de alertas (decisión 6) |
| Cómo trabajo | Lista de cuatro, título y una frase, sin iconos | Lista de nueve áreas, igual |
| Hechos | No hay | «Cosas que han pasado», cada línea con su `CheckItem` |
| Con qué | Una fila de `Badge` | Una fila de `Badge` |

Las listas no llevan tarjetas ni iconos: tres tarjetas de icono, título y frase es justo lo que la receta de portada dice que sobra (CPS-007). Cada sección empieza con un `SectionHeader`. El texto de la primera pantalla mide como mucho el ancho de párrafo de Regula.

### 3. El interruptor

`Tabs` de Regula con dos pestañas y `href`, para que funcione sin JavaScript y cada cara tenga su dirección: `/` y `/?view=security` (`/en?view=security` en inglés). El parámetro va en inglés (LNG-004). La canónica de las dos es la de la portada.

Se descarta `ButtonGroup`, que no dice cuál está elegida a un lector de pantalla, y una ruta aparte, porque no son dos páginas.

Al cambiar, la primera pantalla no se mueve: la frase y los bloques ocupan el mismo sitio en las dos caras (CPS-010).

### 4. Cómo se distinguen las dos caras

Se probó la cara de seguridad en blanco y negro, sin tokens de marca. Quedó plana: sin color y sin letra de código (TYP-001 la reserva para código), solo se distinguía por lo que no llevaba. Jotis decidió devolverle el color.

Ahora se distinguen por lo que enseñan y por el fondo de la primera pantalla, que es donde la norma deja poner un patrón (BKG-001): casillas en desarrollo y círculos concéntricos en ciberseguridad. El trazo a mano bajo el nombre es el mismo en las dos.

### 5. Cada aplicación, como lo que es

Se repasaron los 150 componentes de Regula para ver cuáles enseñaban mejor cada aplicación (CPS-005):

- **Regula:** `BrowserFrame` con componentes reales dentro (`ButtonGroup`, `Toggle`, `MetricCard` con `AnimatedNumber` y `ProgressBar`). Se usan solos, que es lo que STA-007 permite en una portada: mientras tanto el marco va con `inert`, hay un botón «Parar y probar», y con movimiento reducido no empieza. Las cifras de la muestra son inventadas y no hablan de nadie.
- **Iter, Ornatus y las licencias:** `LinkCard` con su captura en un `LaptopMockup`, una por tema (BKG-003). Una captura no va en `BrowserFrame`.
- **Scaena:** una `StreamScene` real de «sin directo», siempre en oscuro (CMP-010). Es quieta: la de «empezando» lleva una cuenta atrás.
- **Mandatum:** `Terminal` con una partida real, sacada del juego con la semilla de ejemplo. Va en español en los dos idiomas, porque el juego está en español.
- Las aplicaciones de la suite llevan su `AppIcon` delante del nombre (BRA-002).

Regula y Mandatum ocupan una fila entera cada una, y las otras cuatro van en una rejilla entre las dos.

### 6. El triaje de alertas

Una bandeja con cinco alertas inventadas pero creíbles. Cada una tiene un `ButtonGroup` con «Es real» y «Es normal». Al decidir, un `Badge` dice si se acertó y un `Alert` al lado explica por qué. El `Alert` está desde el principio, con una pista, para que la bandeja no se mueva (CPS-010).

- Todo con clics y teclado. Nada se mueve solo.
- Sin puntuación, sin contador y sin premio: es una muestra, no un juego.
- Los textos no llevan nombres, direcciones ni datos reales.
- No va en `Table`: una tabla enseña datos y nada más (CMP-002).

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
