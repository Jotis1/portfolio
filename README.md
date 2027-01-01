# jotis.me

El sitio personal de Jotis: [jotis.me](https://www.jotis.me). Está en español y en inglés, y usa el sistema de diseño [Regula](https://regula.jotis.me).

## Desarrollo

Requiere [Bun](https://bun.sh).

```sh
bun install                         # instala las dependencias
bun run dev                         # arranca la web en http://localhost:3000
bun run build                       # la construye
bun run test                        # tests unitarios
bunx playwright install chromium    # solo la primera vez: el navegador de los tests
bun run test:e2e                    # tests en el navegador, sobre el build
bun run typecheck                   # tipos
bun run lint                        # Biome: lint y formato
bun run check                       # las normas de Regula que una máquina puede ver
```

## Cambiar el contenido

- Experiencia: `src/data/jobs.ts`
- Aplicaciones: `src/data/apps.ts`
- Herramientas de cada cara: `src/data/faces.ts`
- Iconos de las listas: `src/data/icons.ts`
- Imagen de compartir: `bun run scripts/capture-share.ts`, con la web arrancada, cada vez que cambie la primera pantalla
- Textos: `src/data/messages/es.ts` y `en.ts`
