# Proposal

## Why

jotis.me es hoy un portfolio de una sola página que no enseña lo que Jotis ha construido desde entonces: Regula, Iter y Scaena no aparecen. Además tiene textos equivocados, un enlace a un blog que no existe y una wiki que no pinta nada en un sitio personal.

La web pasa a ser el sitio personal de Jotis y la entrada a sus aplicaciones, con el mismo sistema de diseño y las mismas normas que ellas.

## What Changes

- **Portada nueva**: quién es Jotis y sus aplicaciones en la primera pantalla. Después, la experiencia resumida y el contacto.
- **Hub de aplicaciones** en `/apps`: cada aplicación con su icono, qué hace, su estado y su enlace. Empieza con Regula, Iter y Scaena.
- **Experiencia** en `/experience`: jefe de ciberseguridad y desarrollador sénior en Becall y, antes, desarrollador júnior.
- **Contacto**: correo, GitHub y LinkedIn en la portada y en el pie. Sin formulario.
- **Español e inglés**: el español en la raíz y el inglés en `/en`. **BREAKING**: las direcciones actuales pasan de inglés a español.
- **Aspecto de Regula**: sus componentes, tokens, tipografías e iconos sustituyen a los propios, en claro y en oscuro.
- **Normas de Regula en el repositorio**: estructura, seguridad, accesibilidad, tests y comprobaciones automáticas en cada PR.
- **BREAKING**: se retira `/wiki/naming-standard`, con su contenido y su código.
- Se quitan la tira de 40 tecnologías, los contadores, la edad escrita a mano y el aviso de Yoruverse sin destino.
- Se quita la sección de proyectos: los que había ya no funcionan o son demasiado pequeños. La app de Becall pasa a la experiencia.
- **BREAKING**: se retiran `/cv` y el PDF del CV, de momento.
- **Cuaderno de Regula**: `docs/regula-beta.md` recoge lo que funciona y lo que no al usar la beta de Regula en un proyecto real.

Quedan fuera: blog, formulario de contacto, cuentas de usuario, base de datos y CV descargable.

La prioridad es el diseño y, después, el rendimiento. El orden de las tareas lo sigue.

## Capabilities

### New Capabilities

- `site-shell`: lo común a todas las páginas: cabecera, navegación, pie con contacto, tema claro y oscuro, página de error y direcciones antiguas.
- `localization`: español e inglés, sus direcciones y el cambio de uno a otro.
- `home-page`: la portada y el orden de lo que cuenta.
- `app-hub`: el catálogo de aplicaciones, con su estado y su enlace.
- `work-experience`: la trayectoria profesional.
- `standards-compliance`: accesibilidad, seguridad, buscadores y peso, comprobados en cada PR.

### Modified Capabilities

Ninguna. El repositorio aún no tiene specs.

## Impact

- **Código**: el código pasa a `src/`. Se reescriben las páginas y casi todo `components/`. Los datos de `lib/data` se conservan corregidos y en dos idiomas.
- **Dependencias**: entra `@jotis-me/react` en su beta 1.0.0, y suben Next.js, React, Tailwind, TypeScript y Biome. Salen `next-themes`, `motion`, `react-markdown`, `remark-gfm`, `remark-rehype`, `@tailwindcss/typography` y la dependencia `portfolio`, que apunta al propio proyecto.
- **Direcciones públicas**: nuevas `/apps`, `/experience` y sus versiones en `/en`. Desaparecen `/wiki/naming-standard`, `/cv` y `/cv.pdf`.
- **Despliegue**: sigue en Vercel, sin servicios nuevos ni variables de entorno.
