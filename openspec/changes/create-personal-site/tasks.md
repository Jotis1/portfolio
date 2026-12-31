# Tasks

## 1. Retirar la wiki (PR propia)

- [x] 1.1 Quitar `app/wiki/`, `content/`, `components/base/markdown-renderer.tsx`, su entrada en `app/sitemap.ts` si la tiene y las dependencias que solo usaba. Comprobar que `bun run build` pasa, que `/wiki/naming-standard` da 404 y que no queda ninguna referencia en el código

## 2. Base del proyecto

- [x] 2.1 Mover el código a `src/` y subir Next.js, React, Tailwind, TypeScript y Biome a su última versión estable, con `engines.node`. Quitar la dependencia `portfolio`. Comprobar que `bun install --frozen-lockfile` y `bun run build` pasan
- [x] 2.2 Poner el bloque de la guía en `biome.json` y los siete flags en `tsconfig.json`, y añadir el script `typecheck`. Comprobar que `biome ci --error-on-warnings .` y `bun run typecheck` pasan
- [x] 2.3 Añadir `AGENTS.md`, `CLAUDE.md`, `.mcp.json` con Regula y `SECURITY.md`, y poner al día el README. Comprobar que cada comando del README funciona tal como está escrito
- [x] 2.4 Montar Vitest y Playwright con axe, con un test mínimo de cada uno. Comprobar que `bun run test` y `bun run test:e2e` pasan

## 3. Idiomas, seguridad y marco común

- [x] 3.1 Crear `[lang]`, los catálogos `es` y `en` y las reescrituras de `proxy.ts`. Comprobar con tests las direcciones de `localization`, incluida la redirección de `/es/...`, y que quitar un texto de `en.ts` hace fallar `typecheck`
- [x] 3.2 Añadir la CSP con nonce y el resto de cabeceras. Comprobar con un test las cabeceras de `/` y `/en`, y en el navegador que no hay errores de CSP
- [x] 3.3 Instalar `@jotis-me/react@1.0.0-beta.0`, abrir el cuaderno `docs/regula-beta.md` y montar el layout con sus estilos, `ThemeScript`, `SkipLink`, `RegulaNext` y `RegulaMessages`, y el selector de tema. Quitar `next-themes`. Comprobar con Playwright que el tema elegido se conserva y que no parpadea al cargar
- [x] 3.4 Hacer la cabecera, con el cambio de idioma y el menú móvil, y el pie con el contacto. Comprobar con Playwright los escenarios de `site-shell`, a 360 px y a 1440 px
- [x] 3.5 Hacer la página de error en los dos idiomas y quitar `/cv` y el PDF. Comprobar que `/en/nothing-here` da 404 en inglés y que `/cv` y `/cv.pdf` dan 404

## 4. Diseño

- [x] 4.1 Escribir los datos de aplicaciones, experiencia y enlaces en `src/data/`, en los dos idiomas y con sus esquemas. Comprobar con tests que falla una aplicación abierta sin `https` y una fecha con formato incorrecto
- [x] 4.2 Hacer la portada. Comprobar los escenarios de `home-page`, con el nombre, la dedicación y una aplicación visibles a 1440 por 900 sin desplazarse
- [x] 4.7 Convertir la portada en una historia por capítulos, como pidió Jotis al ver la primera versión. Comprobar con Playwright el cambio de color y el test
- [ ] 4.3 Enseñar la portada a Jotis en una vista previa, en móvil y ordenador, en claro y en oscuro. Comprobar que da el visto bueno al diseño antes de seguir
- [x] 4.4 Hacer `/apps` con el mismo diseño. Comprobar con Playwright los escenarios de `app-hub`, y con un test de componente las tarjetas de acceso privado y en desarrollo
- [x] 4.5 Hacer `/experience`. Comprobar los escenarios de `work-experience`, con las fechas en los dos idiomas y con `TZ=America/Los_Angeles`
- [x] 4.6 Quitar los componentes, imágenes, estilos y dependencias que ya no se usan. Comprobar que el build pasa y que una búsqueda de cada uno no da resultados

## 5. Comprobaciones en cada PR

- [ ] 5.1 Copiar de Iter las comprobaciones de normas, colores, auditoría, commits y peso que aplican a una app sola, con sus tests. Comprobar que `bun test scripts/` pasa y que cada una falla con un caso malo
- [ ] 5.2 Crear el workflow de CI con un único job puerta, y Dependabot semanal. Comprobar en una PR que la puerta sale en verde, y en rojo si se rompe un test a propósito

## 6. Rendimiento

- [ ] 6.1 Medir el build de producción con Lighthouse en móvil y corregir lo que pase de los límites de `standards-compliance`: imágenes, fuentes y JavaScript que llega al navegador. Comprobar que las tres páginas cumplen LCP y CLS
- [ ] 6.2 Fijar los límites de peso por página y el del CLS en el CI. Comprobar que la puerta pasa con ellos y falla con una página más pesada

## 7. Buscadores

- [ ] 7.1 Añadir metadatos, canónicas, `hreflang`, icono e imagen para compartir de cada página, y rehacer `sitemap.xml` y `robots.txt`. Comprobar con un test que cada página tiene los suyos, un solo `h1` y su sitio en el mapa

## 8. Comprobación conjunta

- [ ] 8.1 Pasar axe a todas las páginas, en los dos temas y los dos idiomas. Comprobar que no hay errores serios ni críticos
- [ ] 8.2 Revisar los textos y el resultado final con Jotis en la vista previa. Comprobar que da su visto bueno antes de fusionar
- [ ] 8.3 Repasar `docs/regula-beta.md`. Comprobar que cada nota se puede reproducir con la versión instalada y que no habla de otra cosa que de Regula

## Workflow follow-up

- Archivar el cambio cuando esté fusionado y publicado.
