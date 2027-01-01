# jotis.me

El sitio personal de Jotis: una sola página, en español y en inglés. El resto de comandos está en [README.md](README.md).

```sh
bun install        # instala las dependencias
bun run dev        # arranca la web en http://localhost:3000
bun run build      # la construye
bun run test       # tests unitarios
bun run test:e2e   # tests en el navegador, sobre el build
bun run lint       # Biome: lint y formato
bun run check      # las normas de Regula que una máquina puede ver
```

## Estructura

| Carpeta                | Contenido                                            |
| ---------------------- | ---------------------------------------------------- |
| `src/app/[lang]`       | Las páginas. `src/proxy.ts` pone el idioma y la CSP  |
| `src/components`       | Lo que usan dos páginas o más                        |
| `src/features`         | Lo que usa una sola página                           |
| `src/data`             | Experiencia, proyectos y textos en los dos idiomas   |
| `scripts/`             | Las comprobaciones de la CI, copiadas de Iter        |
| `openspec/`            | Specs y cambios                                      |
| `docs/regula-beta.md`  | Cuaderno de la beta de Regula                        |

## Normas

- Se siguen las [normas de Regula](https://regula.jotis.me/standards/). Su MCP está en `.mcp.json`.
- Regula va en su beta, con la versión exacta. Todo lo que se encuentre de ella, bueno o malo, se apunta en `docs/regula-beta.md`.
- La imagen de compartir es una captura de la primera pantalla. Si esa pantalla cambia, en textos o en diseño, se repite en el mismo cambio: `bun run build`, `bun run start` y, en otra terminal, `bun run scripts/capture-share.ts`. Una prueba avisa si cambian los textos; el diseño no lo ve nadie más.
- Antes de crear un componente, se busca en Regula.
