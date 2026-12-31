# Dos caras: desarrollo y ciberseguridad

## Why

La portada cuenta solo la mitad: una lista de tecnologías y proyectos antiguos. Jotis hace dos trabajos, desarrollo y ciberseguridad, y la web no enseña el segundo ni lo distingue del primero.

## What Changes

- La portada pasa a tener dos caras en la misma página, con un interruptor para cambiar de una a otra. Desarrollo es la que se ve al entrar.
- Las dos caras tienen la misma estructura (una frase, lo que se enseña, cómo trabajo y con qué), para que el cambio se note y nada salte de sitio.
- La cara de ciberseguridad va en blanco y negro: solo tokens neutros, sin color de marca, y con la letra de código para los datos. El tema claro u oscuro lo sigue eligiendo quien visita.
- Contenido nuevo, revisado por Jotis, en `content.md`:
  - Desarrollo: seis trabajos (Regula, Iter, Scaena, Ornatus, las licencias y Mandatum), cuatro maneras de trabajar y ocho herramientas.
  - Ciberseguridad: tres cifras, hasta dónde llega, un día cualquiera, nueve áreas, once cosas que han pasado y diez herramientas.
  - Común: quién es, experiencia, formación, sobre mí y contacto.
- Una pieza interactiva en la cara de ciberseguridad: un triaje con alertas de ejemplo, en el que quien visita decide cuál es real y lee por qué.
- Se van la lista de cuarenta tecnologías, los dos contadores, la novedad de «Yoruverse», los proyectos antiguos y el empleo en Furor Games.
- Se va el menú lateral de secciones: la página es más corta y el interruptor hace de navegación.

## Capabilities

### New Capabilities

- `alert-triage`: la pieza interactiva de la cara de ciberseguridad.

### Modified Capabilities

- `home-page`: la portada tiene dos caras y otro contenido; desaparece el menú de secciones.

## Impact

- `src/features/home`, `src/data` y `src/data/messages` se reescriben casi enteros. Los datos antiguos (`skills.ts`, `projects.ts`) se van.
- Hacen falta capturas reales de Regula, Iter, Scaena y Ornatus en `public/images`.
- Los textos se traducen al inglés.
- Sin dependencias nuevas.
- Privacidad: Becall solo se nombra en la experiencia. Ningún incidente se cuenta con detalle, y las alertas del triaje son inventadas.
