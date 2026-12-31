# Aplicar las normas de Regula

## Why

La portada ya usa los componentes de Regula, pero el repositorio y el diseño no siguen sus normas: el código vive en la raíz, no hay tests ni CI, la web solo está en inglés, se mueve sola y pinta más marca de la que la norma deja.

## What Changes

- Estructura: el código pasa a `src/` (`app`, `components`, `features`, `data`, `lib`), con `test/`, `e2e/` y `scripts/` (STR-002 a STR-005). Los datos dejan zod y son objetos tipados con sus textos en los dos idiomas.
- Idiomas: español en `/` e inglés en `/en`, con `lang`, canónica y `hreflang` por página (LOC-001, LOC-003, LOC-005). Los textos se escriben en castellano, de tú (CNT-001).
- Diseño:
  - La marca se escribe «jotis.me», en minúscula y en negrita (BRA-001).
  - Nada se mueve solo: se van la cinta de tecnologías, la entrada con desenfoque y el contador (STA-003, STA-007). Las tecnologías son una lista quieta.
  - Dos trazos a mano, los de `@jotis-me/assets`: el subrayado del nombre y la flecha hacia GitHub (BKG-002). El patrón de fondo queda solo en la cabecera (BKG-001).
  - Menos manchas de marca: las secciones y las tarjetas son neutras; el empleo actual conserva el borde (COL-002).
  - Los títulos en seminegrita (TYP-002), los anchos con `Container` (LAY-003), la foto con su borde interior (COL-010) y el pie con el `Footer` de Regula.
- Accesibilidad y SEO: enlace para saltar al contenido, un solo `main` y un solo `h1`, metadatos e imagen para compartir por página (ACC-003, SEO-001 a SEO-007).
- Seguridad: CSP con nonce en `src/proxy.ts`, cabeceras en `next.config.ts`, `SECURITY.md`, auditoría de dependencias (SEC-001, SEC-010, SEC-012).
- Calidad: Vitest, Playwright con axe en los dos temas, presupuesto de peso por página y una CI con un único check obligatorio (TST-001, TST-005, PRF-002, PRF-003, INT-003). Las comprobaciones se copian de Iter.
- **BREAKING**: se retiran `/cv`, `public/cv.pdf` y el enlace a `/blog`, que no existía.

## Capabilities

### New Capabilities

- `home-page`: qué enseña la única página del sitio y cómo se comporta.
- `standards-compliance`: qué comprueba el repositorio de las normas de Regula antes de aceptar un cambio.

### Modified Capabilities

Ninguna: no había specs.

## Impact

- Todo el código de la web cambia de sitio. Las direcciones `/cv` y `/cv.pdf` dan 404.
- Dependencias fuera: `motion`, `zod`, `next-themes`. Dentro: `@jotis-me/assets`, Vitest, Playwright, axe y commitlint.
- STK-005 (Turbo) no se aplica: el repositorio tiene un solo paquete y Turbo reparte tareas entre varios.
- El contenido (empleos, proyectos, la novedad de «Yoruverse») se traduce pero no se revisa: es decisión de Jotis.
