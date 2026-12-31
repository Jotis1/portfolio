# Design

## Context

La web actual es un proyecto de Next.js 16 sin `src/`, con componentes propios, `next-themes` y animaciones con `motion`. No tiene tests ni CI. El motivo del cambio está en `proposal.md`.

Tres cosas condicionan el diseño:

- Regula acaba de sacar su 1.0.0-beta.0, y esta web es uno de los proyectos reales con los que se prueba.
- Iter ya cumple las normas de Regula y tiene hechas las comprobaciones del repositorio (`scripts/`), la CSP con nonce y los presupuestos de peso.
- La norma pide el español en la raíz y el inglés en `/en` (LOC-005).

## Goals / Non-Goals

**Goals:**

- Que el diseño se vea y se corrija pronto, antes de montar lo demás.
- Que añadir una aplicación sea editar un solo archivo de datos.
- Usar piezas de Regula y escribir solo lo que no exista allí.
- Poder publicar por partes, sin una rama gigante.

**Non-Goals:**

- Convertir el repositorio en un monorepo: solo hay una app. Turbo tampoco entra, porque su norma habla de recorrer varios workspaces (STK-005).
- Un gestor de contenidos. Los datos viven en el código.
- Consultar en directo si cada aplicación funciona. El estado se escribe a mano.

## Decisions

### D1. Regula en su beta

Se instala `@jotis-me/react@1.0.0-beta.0`, con la versión exacta. Lo pide Jotis: la beta está recién terminada y hay que verla funcionar en proyectos reales. Es una excepción a VER-014, que pide la última estable, y termina cuando salga la 1.0.0.

Si algo de Regula falla, se apunta en `docs/regula-beta.md` y se resuelve aquí con lo mínimo. Regula no se toca desde este repositorio.

### D2. Estructura

```text
src/app/[lang]/            layout, portada, apps, experience, 404
src/components/            cabecera, pie y piezas que usan dos páginas o más
src/features/<página>/     lo que solo usa una página
src/data/                  aplicaciones, experiencia y enlaces
src/data/messages/         es.ts y en.ts
src/lib/                   idioma, CSP y metadatos
src/proxy.ts
```

### D3. Idiomas con `[lang]` y `proxy.ts`, sin biblioteca

Las páginas viven en `[lang]`. `proxy.ts` reescribe por dentro `/apps` a `/es/apps` y redirige `/es/...` a la dirección sin prefijo. Son dos idiomas y pocas frases, así que una biblioteca de traducciones no compensa.

`en.ts` se declara con el tipo de `es.ts`: si falta un texto, no compila. Los textos de los datos son `{ es, en }`, con el mismo efecto. `RegulaMessages` pone en inglés los textos propios de los componentes.

### D4. CSP con nonce, a cambio de pintar en cada visita

SEC-012 pide una CSP sin `unsafe-inline`, con el nonce en `proxy.ts`. Con nonce, Next.js pinta cada página en el servidor en cada visita, y se pierde la caché estática. Las páginas no consultan nada externo, así que el coste debería ser pequeño. Se mide en el grupo de rendimiento: si el LCP pasa de 2,5 s, esta decisión se revisa con Jotis. La alternativa era mantener `unsafe-inline`, que es lo que hay ahora y la norma prohíbe.

### D5. Piezas de Regula

| Parte                | Pieza                                                             |
| -------------------- | ----------------------------------------------------------------- |
| Cabecera             | `HeaderNav`, con el menú móvil que ya trae                         |
| Aplicaciones         | `LinkCard` con `AppIcon`; `Card` si no hay enlace; `Badge` de estado |
| Pie                  | `Footer`                                                          |
| Página no encontrada | `EmptyState`                                                      |
| Base                 | `Container`, `SkipLink`, `ThemeScript`, `RegulaNext`                |

La lista de la experiencia es HTML propio con los tokens de Regula. `ActivityFeed` no sirve: gira en torno al autor de cada hecho, y aquí siempre sería el mismo.

### D6. Portada: una historia que acaba en las aplicaciones

Lo pidió Jotis al ver la primera versión, que era corta y no contaba nada. Arriba siguen su nombre, a qué se dedica y los enlaces a las aplicaciones. Debajo va su trayectoria en una línea de tiempo de siete capítulos, y al final, las aplicaciones y el contacto.

No hay fotos de aquellas épocas, así que cada capítulo enseña una pieza de Regula: una conversación, código, una consola, un test que se contesta. En el de Regula se cambia el color de toda la página con `brandCss`, que solo se descarga al elegir un color.

### D7. Icono del sitio

`AppIcon` con las letras «Jo» en la variante `mono`. Los tonos libres de la paleta son vecinos de alguno ya usado (BRA-004), y el sitio no es una aplicación más, sino la entrada a todas.

### D8. Fechas como `AAAA-MM`

Los datos actuales usan `new Date('01/12/2024')`, que JavaScript lee como 12 de enero, no como 1 de diciembre. Se guardan como texto `2024-12` y se enseñan con `Intl.DateTimeFormat` en UTC.

### D9. Comprobaciones copiadas de Iter

Se copian de Iter las comprobaciones que aplican a una app sola, y se adaptan sus rutas. Escribirlas de nuevo daría dos versiones de la misma norma. Extraerlas a un paquete compartido es buena idea, pero es otro cambio en otro repositorio.

### D10. Primero el diseño, después el rendimiento

La portada se hace en cuanto existe el marco común, y Jotis la revisa en una vista previa antes de seguir con las demás páginas. El CI se monta después del diseño, a tiempo de fijar los límites de peso. Aun así, cada página nace con sus tests.

### D11. Cuaderno de Regula

`docs/regula-beta.md` es un documento solo sobre Regula, no sobre esta web. Cada nota dice qué se intentó, qué pasó y qué se propone, y va en uno de tres grupos: funciona bien, no funciona, y mejorable. Se escribe en el momento, no al final.

## Risks / Trade-offs

- [Los enlaces en inglés que ya circulan llevan ahora a español] → El cambio de idioma está en la cabecera de todas las páginas.
- [Dos idiomas doblan los textos] → Los tipos impiden olvidar uno, pero no detectan una traducción mala. Jotis revisa los textos antes de publicar.
- [`@jotis-me/react` pesa en el navegador] → Las páginas se pintan en el servidor y hay presupuesto de peso desde la primera página.
- [La beta puede cambiar su API] → Versión exacta, y se sube a mano leyendo su historial.

## Migration Plan

1. Se retira la wiki en una PR propia, antes que nada. No depende de lo demás.
2. El resto se hace en la rama `feat/personal-site`, con vista previa de Vercel.
3. Jotis revisa la vista previa en móvil y ordenador. Al fusionar, se publica.
4. Si algo falla, se vuelve al despliegue anterior desde Vercel. No hay datos que recuperar.
