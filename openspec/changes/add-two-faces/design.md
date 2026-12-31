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
| Lo que se enseña | Regula, Iter y Scaena en `LinkCard`, con su captura en un `LaptopMockup`. Debajo, Ornatus, las licencias y Mandatum como texto | Las tres cifras en grande, y después «Hasta dónde llego» y «Un día cualquiera» |
| Cómo trabajo | Lista de cuatro, título y una frase, sin iconos | Lista de nueve áreas, igual |
| Hechos | No hay | «Cosas que han pasado» en un `DataList`: qué fue a la izquierda y cómo acabó a la derecha |
| Con qué | Una fila de `Badge` | Una fila de `Badge` |

Las listas no llevan tarjetas ni iconos: tres tarjetas de icono, título y frase es justo lo que la receta de portada dice que sobra (CPS-007). Cada sección empieza con un `SectionHeader`.

Las capturas van en un dispositivo y no en `BrowserFrame`, que es para componentes reales (BKG-003). Hay una por tema (`src` y `srcDark`), de 1280 por 800.

### 3. El interruptor

`Tabs` de Regula con dos pestañas y `href`, para que funcione sin JavaScript y cada cara tenga su dirección: `/` y `/?view=security` (`/en?view=security` en inglés). El parámetro va en inglés (LNG-004). La canónica de las dos es la de la portada.

Se descarta `ButtonGroup`, que no dice cuál está elegida a un lector de pantalla, y una ruta aparte, porque no son dos páginas.

Al cambiar, la primera pantalla no se mueve: la frase y los bloques ocupan el mismo sitio en las dos caras (CPS-010).

### 4. Blanco y negro en ciberseguridad

BRA-003 obliga a que la interfaz siga en el índigo de marca, así que la cara de seguridad no puede tener otro color. Lo que sí puede es no usar ninguno:

- Solo tokens neutros. Ningún token `brand` dentro de la cara, y un test lo comprueba.
- El interruptor es `Tabs` en `button-border`, que marca lo elegido sin color.
- El fondo de cuadrícula de la primera pantalla y el trazo a mano se quedan solo en desarrollo. En seguridad, fondo liso. El trazo conserva su hueco para que nada se mueva.

Funciona en claro y en oscuro, y no se fuerza el tema.

Se descartó la letra de código para las cifras y el registro: TYP-001 la reserva para código, teclas, identificadores y secretos. Las cifras van en Bricolage, que es lo que la norma da a una cifra destacada.

Se descartó forzar el modo oscuro con `dark-mode` en el contenedor. La norma lo permite (COL-001), pero le quita la elección a quien visita.

Si en blanco y negro no convence, la salida acordada con Jotis es devolverle el índigo.

### 5. El triaje de alertas

Queda fuera de este cambio. Irá en uno propio, cuando las dos caras estén vistas.

### 6. Datos

`src/data` tiene `apps.ts`, `faces.ts` (las dos caras y sus herramientas) y `jobs.ts`. Los textos de las dos caras viven en los catálogos de cada idioma, y las frases con datos llevan su hueco (`Desde {year}`, LOC-004).

## Risks / Trade-offs

- **La cara de seguridad queda sosa al lado de la de desarrollo** → es el riesgo principal, y sin letra de código tiene menos con qué distinguirse. Se decide con las capturas delante.
- **Nombrar a Becall y dar cifras de plantilla** → es decisión de Jotis. No se dice el tamaño del equipo de seguridad ni cómo se conectan las sedes.
- **Capturas que envejecen** → se rehacen con `bun run scripts/capture-apps.ts`.
- **Iter pide sesión** → su captura es de la portada pública.

## Open Questions

Ninguna. Las tres que había se cerraron así: el triaje va en un cambio aparte, las capturas siguen el tema y las nueve áreas se ven enteras.
