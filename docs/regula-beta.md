# Cuaderno de la beta de Regula

Lo que se ha encontrado al usar Regula en una web real. Solo habla de Regula, no de la web.

- **Versión:** `@jotis-me/react` 1.0.0-beta.0
- **Dónde:** Next.js 16.5.3, React 19.3.1 y Tailwind 4.3.5, con dos idiomas, dos temas y CSP con nonce
- **Desde:** 31 de diciembre de 2026

El resumen ordenado y comprobado está en [regula-beta-report.md](regula-beta-report.md).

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

## Aplicar las normas a la web migrada

Versión: `@jotis-me/react` y `@jotis-me/assets` 1.0.0-beta.0. Fecha: 2026-12-31.

### Bien

- Las normas se dejan leer por MCP una a una y dicen qué hay que hacer. Con unas cuarenta salió la lista entera de cambios.
- axe pasó a la primera en las dos páginas y en los dos temas, solo con componentes y tokens de Regula.
- `SkipLink`, `ThemeScript` con `nonce` y `Container` encajan sin escribir nada propio.
- `Footer` en `compact-links` sustituye al pie propio con tres líneas.
- Los trazos de `@jotis-me/assets/hand-drawn` sirven como máscara CSS, así toman el color del texto y cambian con el tema.
- Las comprobaciones de Iter (que vienen de Regula) se copian y funcionan: 137 tests suyos pasan aquí.

### Mejorable

- Regula no publica sus comprobaciones. Hay que copiar nueve scripts con sus tests de otro repositorio, y cada copia envejece por su cuenta. Es lo que más tiempo se lleva.
- Las comprobaciones dan por hecho un monorepo: `check-package-names` revienta sin `workspaces`, `check-dev` exige `turbo run` (STK-005) aunque haya un solo paquete, y hay rutas `apps/web` escritas a mano. STK-005 no dice qué hace un repositorio de una sola aplicación.
- `check-dev` lee el README con finales de línea de Windows y dice que no tiene comandos. En Linux no pasa.
- Los scripts traen `biome-ignore` de una regla de Turbo (`noUndeclaredEnvVars`) que sin Turbo sobra y Biome avisa.
- `@jotis-me/assets/logos` tiene pocos logos de tecnología (faltan TypeScript, Bun, Next.js a color, PostgreSQL, Prisma y más). La lista de tecnologías se quedó en texto para no mezclar dos librerías de logos.
- STA-003 y STA-007 dejan fuera la cinta de logos y el contador que arranca solo, y Regula no ofrece una alternativa quieta para «muchas tecnologías»: hay que montarla con `Badge`.
- La página pesa 280 kB de JavaScript en gzip siendo casi todo texto. `Tabs`, `Dropdown`, `Button` y `Footer` arrastran react-aria aunque la página apenas tenga interacción.
- `Card` no tiene una forma de marcar una tarjeta como «la actual»: se hizo con `className="border-brand"`.

## Poner las dependencias al día

Fecha: 2026-12-31.

### Mejorable

- La etiqueta `latest` de npm sigue en 0.31.0 y la beta va aparte. `bun update --latest` baja `@jotis-me/react` y `@jotis-me/assets` de 1.0.0-beta.0 a 0.31.0 sin avisar. Hay que volver a fijar la beta a mano después de cada actualización general.

## Las dos caras de la portada

Fecha: 2026-12-31.

### Bien

- `Tabs` con `href` en todos los elementos pasa a ser una `nav` de enlaces con `aria-current`. El interruptor de caras funciona sin JavaScript y cada cara tiene su dirección, sin escribir nada propio.
- `LaptopMockup` con `src` y `srcDark` cambia la captura con el tema y solo descarga la que se ve.
- `LinkCard` con `preview` resuelve la tarjeta de aplicación entera, con un solo enlace.
- `DataList` con `align="end"` sirve tal cual para un registro de «qué pasó y cómo acabó».
- La receta de portada y las normas de composición se leen por MCP y cambian decisiones: de ahí salió quitar las tarjetas con icono.
- Las normas corrigieron la propuesta antes de programar: BKG-003 (una captura no va en `BrowserFrame`) y TYP-001 (la letra de código no es para cifras).

### Mejorable

- No hay forma de dar carácter a una parte de la página sin color. BRA-003 fija el índigo y TYP-001 reserva la letra de código, así que una cara «en blanco y negro» solo puede distinguirse por lo que no lleva. Falta una norma o una receta para una misma página con dos registros.
- `SectionHeader` está descrito para ajustes y formularios. Para una sección de contenido de una portada no hay cabecera propia, y su título (`text-lg`) queda pequeño.
- `get_component` devuelve la ficha entera en una línea de JSON de varios miles de caracteres. Para leer solo la guía o solo las props hay que cortarla a mano.
- No encontré una pieza para una cifra destacada sin tarjeta. `MetricCard` es una tarjeta, y no la probé: tres cajas seguidas chocaban con la guía de `Card` («si todo va en tarjetas, ninguna separa nada»). Las cifras se quedaron en una lista propia.

## Repaso de todos los componentes para la portada

Fecha: 2026-12-31. Se leyó la lista entera (150 componentes) buscando qué enseñaba mejor cada cosa.

### Bien

- La lista de `list_components` viene agrupada y con una frase por componente: se repasa entera en un rato y salen usos que buscando por nombre no salían (`StreamScene` para Scaena, `Terminal` para un juego de terminal, `CheckItem` para un registro de cosas resueltas).
- STA-007 da una salida al «nada se mueve solo»: un componente real puede usarse solo en una portada si se puede parar. La muestra de Regula sale de ahí.
- `BrowserFrame` tiene `theme`, para pintar su interior en oscuro aunque la página esté en claro. La muestra lo usa con un `Toggle` dentro.
- `StreamScene` se ajusta sola al ancho de su caja, sin `ScaledPreview`.
- `AppIcon` con `app` trae las letras y el tono de cada aplicación de la suite.
- `Terminal` distingue comando, salida y aviso con una palabra por línea.

### Mejorable

- El `Toggle` esconde su `input`: en un test hay que pulsar el texto de la etiqueta, no el interruptor. Lo mismo que pasó con `RadioGroup`.
- STA-007 pide que el componente que se usa solo «no reciba el foco ni se anuncie», pero ningún componente trae eso: hay que envolverlo en `inert` a mano y montar el botón de parar. Una pieza `Demo` que lo hiciera evitaría que cada app lo resuelva a su manera.
- `Terminal` necesita 360 px o más: en un móvil estrecho desborda si su caja no tiene `min-width: 0`.
- No hay `AppIcon` para una app que no es de la suite sin elegir letras y tono a mano (BRA-004), así que dos de las seis aplicaciones van sin icono.

## Rehacer la portada en Design y en código

Fecha: 2026-12-31.

### Bien

- `MetricCard`, `LineChart` y `PieChart` montan un panel de estadísticas creíble sin una línea de estilos propios.
- La ficha de `ActivityGauge` avisa de que el reparto de un total es cosa de `PieChart`. Evitó un error.
- La copia de Regula en Claude Design trae los componentes de verdad: el diseño y la web salen iguales.

### Mejorable

- (Resuelto el mismo día al sincronizar la copia.) La copia de Design iba con los nombres de antes de la beta: `type` en `Tabs` y `Badge` donde la beta usa `variant`, `variant` en `StreamScene` donde usa `type`, y `labels` en las gráficas donde usa `categories`. Con el nombre nuevo, `Tabs` y `Badge` pintan otra variante sin avisar y la gráfica rompe la página entera.
- `LinkCard` deja 2 px entre el título y la descripción. Con un icono en el título queda pegado, y hay que meter el relleno a mano dentro de `title`.
- `divide-secondary` y `divide-border-secondary` se parecen a `border-secondary`, pero solo uno pinta el token. El otro saca la raya en el color del texto, y nada avisa.
- `LineChart` reserva sitio bajo el dibujo para el resultado de medir. En un panel queda un hueco que parece un error.

## El panel a escala y las secciones con más cuerpo

Fecha: 2026-12-31, con la copia de Design ya sincronizada.

### Bien

- `ScaledPreview` convierte un panel de escritorio en una pantalla en miniatura con dos números. Lo hace el CSS, sin medir nada: no hay saltos al cargar.
- Con la copia sincronizada, los tableros usan los mismos nombres que la web.
- `Table` pinta estados con color solo con `type: "badge"` en la columna.
- `interactive={false}` en las gráficas quita también la pista de medir y su hueco.

### Mejorable

- `ScaledPreview` pide `contentHeight` a mano. Si el contenido crece, se corta por abajo sin avisar.
- `BrowserFrame` sin `url` pone «jotis.me». En una muestra inventada parece una página real del sitio: mejor vacío.
- El README de la copia de Design habla de las banderas de Untitled UI, pero `Jotis` no las trae: solo los iconos de línea.
- No hay una pieza para una banda de lado a lado con otro fondo. Se ha hecho una propia con `Container` dentro.

## Experiencia, formación y listas

Fecha: 2027-01-01.

### Bien

- `FeaturedIcon` da cuerpo a una lista sin meterla en cajas.
- `Disclosure` pliega una lista larga sin JavaScript y el navegador anuncia si está abierta.
- `Card` con `as="li"` deja las tarjetas de una fila del mismo alto solo con la rejilla.

### Mejorable

- `FeaturedIcon` con `color="brand"` es un tinte suave en claro y un morado macizo en oscuro. Uno suelto queda bien, nueve seguidos pesan más que el texto. En las listas va `modern` en gris.
- No hay una pieza para un trabajo o un estudio (título, sitio, años, estado). `TeamMemberCard` es de personas y `ProgressSteps`, de procesos. Se ha montado con `Card`, `FeaturedIcon` y `Badge`.

## La primera pantalla

Fecha: 2027-01-01.

- **Bien:** `Message` funciona sin JavaScript y sirve fuera de un chat: una conversación de muestra apenas pesa (0,6 kB).
- **Bien:** la receta de portada pide «una pieza propia, solo una». Ayudó a descartar un collage de componentes.
- **Mejorable:** no hay receta para una web personal. La de producto se acerca, pero habla de precios y de empezar a usarlo.
