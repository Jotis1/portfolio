# jotis.me

El sitio personal de Jotis y la entrada a sus aplicaciones: [jotis.me](https://www.jotis.me). Está en español y en inglés, y usa el sistema de diseño [Regula](https://regula.jotis.me).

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
```

## Cambiar el contenido

- Aplicaciones: `src/data/apps.ts`
- Experiencia: `src/data/jobs.ts`
- Textos: `src/data/messages/es.ts` y `en.ts`
