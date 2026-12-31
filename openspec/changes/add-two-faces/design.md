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
| Lo que se enseña | Tres aplicaciones con captura real en `BrowserFrame` y enlace (Regula, Iter y Scaena). Debajo, una lista compacta con Ornatus, las licencias y Mandatum | Las tres cifras en grande, y al lado «Hasta dónde llego» y «Un día cualquiera» como texto |
| Pieza propia | Ninguna: las capturas ya son el producto | El triaje de alertas |
| Cómo trabajo | Lista de cuatro, título y una frase, sin iconos | Lista de nueve áreas, igual |
| Hechos | No hay | «Cosas que han pasado» como registro: una línea por hecho, en letra de código, con qué fue a la izquierda y cómo acabó a la derecha |
| Con qué | Una fila de `Badge` | Una fila de `Badge` |

Las listas no llevan tarjetas ni iconos: tres tarjetas de icono, título y frase es justo lo que la receta de portada dice que sobra (CPS-007).

### 3. El interruptor

`Tabs` de Regula con dos pestañas y `href`, para que funcione sin JavaScript y cada cara tenga su dirección: `/` y `/?view=security` (`/en?view=security` en inglés). El parámetro va en inglés (LNG-004). La canónica de las dos es la de la portada.

Se descarta `ButtonGroup`, que no dice cuál está elegida a un lector de pantalla, y una ruta aparte, porque no son dos páginas.

Al cambiar, la primera pantalla no se mueve: la frase y los bloques ocupan el mismo sitio en las dos caras (CPS-010).

### 4. Blanco y negro en ciberseguridad

BRA-003 obliga a que la interfaz siga en el índigo de marca, así que la cara de seguridad no puede tener otro color. Lo que sí puede es no usar ninguno:

- Solo tokens neutros: `text-primary`, `text-tertiary`, `border-primary`, `bg-primary` y `bg-secondary`. Ningún token `brand`.
- Lo elegido se marca con peso y con `bg-primary-solid`, no con color.
- Cifras, registro y triaje en la familia de código de Regula.
- El fondo de cuadrícula de la primera pantalla se queda solo en desarrollo. En seguridad, fondo liso.
- Los dos trazos a mano (BKG-002) son de la cara de desarrollo.

Funciona en claro y en oscuro: en claro es negro sobre blanco y en oscuro, al revés. No se fuerza el tema (el visitante lo elige).

Se descarta forzar el modo oscuro con `dark-mode` en el contenedor. La norma lo permite (COL-001), pero le quita la elección a quien visita y no es lo que Jotis quiere.

### 5. El triaje de alertas

Una bandeja con cinco alertas inventadas pero creíbles (un inicio de sesión desde otro país, un comando lanzado desde una web, un envío grande de archivos, un programa de administración legítimo, una actualización). Quien visita elige una y marca «Es real» o «Es normal». Al decidir, aparece debajo una explicación de dos líneas en un sitio ya reservado.

- Todo con clics y teclado. Nada se mueve solo (STA-003, STA-007).
- Sin puntuación, sin contador y sin premio: es una muestra, no un juego.
- Los textos de las alertas no llevan nombres, direcciones ni datos reales.
- Se monta con `Table` o `DataList`, `Button` y `Alert` de Regula. Antes de escribirla se mira si alguno de los tres basta.

### 6. Datos

`src/data` pasa a tener `apps.ts`, `security.ts` (áreas, hechos y alertas del triaje) y `jobs.ts`, con los textos en los dos idiomas como hasta ahora. Las cifras se formatean con `Intl` (LOC-002).

## Risks / Trade-offs

- **La cara de seguridad queda sosa al lado de la de desarrollo** → el triaje y el registro en letra de código le dan carácter sin color. Si no basta, se revisa con capturas delante antes de fusionar.
- **Nombrar a Becall y dar cifras de plantilla** → es decisión de Jotis. No se dice el tamaño del equipo de seguridad ni cómo se conectan las sedes.
- **Capturas que envejecen** → se guardan con la fecha en el nombre y se rehacen con un script de Playwright.
- **Más JavaScript por el triaje** → el presupuesto de peso de la CI avisa. La pieza solo se carga en la cara de seguridad.
- **Iter pide sesión** → su captura es de la portada pública.

## Open Questions

1. ¿El triaje entra en este cambio o en uno aparte, después de ver las dos caras?
2. ¿Las capturas de las aplicaciones van en claro, en oscuro o siguen el tema?
3. ¿La lista de nueve áreas se queda entera o se pliegan las cuatro últimas?
