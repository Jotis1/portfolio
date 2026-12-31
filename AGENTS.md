# jotis.me

El sitio personal de Jotis. Los comandos están en [README.md](README.md).

## Estructura

| Carpeta                | Contenido                                            |
| ---------------------- | ---------------------------------------------------- |
| `src/app/[lang]`       | Las páginas. `src/proxy.ts` pone el idioma y la CSP  |
| `src/components`       | Lo que usan dos páginas o más                        |
| `src/features`         | Lo que usa una sola página                           |
| `src/data`             | Aplicaciones, experiencia y textos en los dos idiomas |
| `openspec/`            | Specs y cambios                                      |
| `docs/regula-beta.md`  | Cuaderno de la beta de Regula                        |

## Normas

- Se siguen las [normas de Regula](https://regula.jotis.me/standards/). Su MCP está en `.mcp.json`.
- Regula va en su beta, con la versión exacta. Todo lo que se encuentre de ella, bueno o malo, se apunta en `docs/regula-beta.md`.
- Antes de crear un componente, se busca en Regula.
