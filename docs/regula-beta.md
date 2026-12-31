# Cuaderno de la beta de Regula

Lo que se ha encontrado al usar Regula en una web real. Solo habla de Regula, no de la web.

- **Versión:** `@jotis-me/react` 1.0.0-beta.0
- **Dónde:** Next.js 16.5.3, React 19.3.1 y Tailwind 4.3.5, con dos idiomas, dos temas y CSP con nonce
- **Desde:** 31 de diciembre de 2026

Cada nota dice qué se intentó, qué pasó y, si hace falta, qué se propone.

## Funciona bien

- **Puesta en marcha.** Con dos `@import` y cuatro piezas en el layout ya hay letra, colores, tema y enlaces. No hizo falta CSS propio.
- **Tema claro y oscuro.** `ThemeScript` y `useTheme` funcionan a la primera. No parpadea, admite el nonce de la CSP y conserva lo elegido.
- **Accesibilidad.** axe no encontró ningún fallo en siete páginas, en claro y en oscuro, sin tocar ningún componente.
- **CSP estricta.** Ningún componente de los usados choca con una CSP sin `unsafe-inline` en los scripts.
- **`HeaderNav` en el móvil.** El menú, el botón y las acciones salen solos con `mobileActions`. A 360 px no se desborda nada.
- **Inglés.** El catálogo `en` traduce los textos de los componentes con una línea. `SkipLink` también lo sigue.
- **`LinkCard` con `preview`.** Enseñar una app con componentes de verdad, inertes, queda mejor que una captura y sigue el tema.
- **`appIconSvg`.** El favicon sale de una llamada, sin abrir Figma.
- **`brandCss`.** Cambia el color de marca de una página ya abierta, en claro y en oscuro, con una llamada y un `<style>`. Los componentes no se enteran, y cargado con `import()` no pesa hasta que se usa.
- **`Terminal`.** Las líneas se escriben por lo que son (`command`, `task`, `warning`), sin dibujar nada a mano.
- **`ProgressSteps` en vertical.** Aunque es para procesos, cuenta bien un ascenso: puestos anteriores hechos y el actual marcado.
- **Tipos.** Los comentarios de cada prop bastan para usar un componente sin abrir la web. TypeScript avisó al pasar un `title` con JSX a `Card`.
- **Recetas y normas del MCP.** La receta `product-home` cambió el diseño: avisa de que un fondo de adorno sobra cuando hay producto que enseñar, y se quitó.

## No funciona

Nada roto hasta ahora.

## Mejorable

- **El `README` del paquete instala otra versión.** Dice `bun add @jotis-me/react`, y eso trae la 0.31.0, porque la beta está en la etiqueta `beta`. El MCP, en cambio, ya describe la 1.0.0-beta.0. Quien siga el README tendrá una versión y leerá la documentación de otra. Propuesta: que el README de la beta diga `@jotis-me/react@beta`.
- **`LinkCard` no tiene sitio para un icono.** Con un `AppIcon` dentro de `title`, la descripción queda pegada: entre los dos solo hay 2 px. Hubo que añadir un margen a mano. Propuesta: una prop `icon` o `media`.
- **`LinkCard` y `Card` no se parecen por dentro.** La primera recibe `title` y `description`; la segunda, solo `children`. En un catálogo donde unas tarjetas enlazan y otras no, hay que montar la segunda a mano para que se vean igual.
- **Los avisos del directo se traducen aparte.** `RegulaMessages` no cambia los textos de `StreamAlert`: hay que pasarle `streamEventsEn` a cada uno. Está documentado y es por peso, pero es fácil olvidarlo y dejar una frase en español.
- **Falta un selector de tema.** Está `useTheme`, pero el botón con sus tres opciones lo escribe cada app. Propuesta: un componente `ThemeMenu`.
- **`ButtonGroup` se corta en el móvil.** Con cuatro opciones de una palabra, a 390 px la última quedó a medias y nada avisaba de que se podía deslizar. Se dejaron tres. Propuesta: un difuminado en el borde cortado.
- **Falta una línea de tiempo.** La portada cuenta una historia por fechas, y la línea, los puntos y las columnas se han hecho a mano.
- **Falta una lista de trayectoria.** `ActivityFeed` es lo más parecido, pero gira en torno al autor de cada hecho. Para una experiencia laboral, con fechas, puesto y texto, se ha hecho con HTML y tokens.
- **Falta una receta de web personal.** Las más cercanas son `product-home` y `local-business`.

## Por mirar

- **Peso.** Una página sencilla, con `HeaderNav` y `Dropdown`, lleva 235 kB de JavaScript y 30 kB de CSS, comprimidos. Falta medir cuánto es de Regula y cuánto de Next.js y React.

## Migrar una web que ya existía

El 31 de diciembre de 2026 se cambiaron los componentes propios de la web antigua por los de Regula, sin tocar el diseño. Lo de arriba salió de una web hecha de cero, que se descartó.

### Funciona bien

- **Los nombres de los tokens coinciden.** La web usaba un tema propio con los mismos nombres (`text-tertiary`, `bg-brand-section`, `text-display-md`). Al cambiarlo por el de Regula, solo dejaron de existir 8 clases de toda la web.
- **Se borra mucho.** Salieron 1.800 líneas de CSS propio, las fuentes, `next-themes` y siete componentes.
- **`BadgeGroup` y `Badge` en `modern`** son iguales que los que había hechos a mano.
- **`Tabs` vertical con `href`** sustituye al menú lateral propio: con `value` marca la sección que se está viendo.
- **`Card` con `header`** resuelve la tarjeta con imagen arriba sin quitarle el relleno a mano.

### Mejorable

- **`Footer` se queda sin ancho.** Dentro de una columna `flex` con `items-center`, el pie mide cero y sus enlaces se apilan fuera, sin fondo. Es por su `@container`. Hubo que darle `w-full`. Propuesta: que lo traiga.
- **`Footer` en `centered` pinta una raya vacía** cuando no hay `copyright` ni `legal`.
- **`AnimatedNumber` no se mueve al cargar**, solo cuando cambia el valor. Para un contador que sube al entrar hay que empezar en cero a mano.
- **Obliga a subir React y Tailwind.** Pide React 19.3.1 y Tailwind 4.3.3. La web tenía React 19.2.3 y hubo que actualizar antes de empezar.
- **`prose` se llama igual que la del plugin de Tailwind.** Con los dos puestos se pisan, y hay que quitar el plugin.
- **En oscuro, `bg-brand-section` es gris.** Una franja de marca pierde el color al cambiar de tema. Falta saber si es a propósito.
- **Falta el radio `4xl`** y un token de borde que sirva como fondo, para una línea de 1 px.
- **No hay marquesina** ni un globo de texto fijo. Se han quedado los propios.
