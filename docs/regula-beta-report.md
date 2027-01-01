# Informe de la beta de Regula

Para quien mantiene Regula. Recoge lo encontrado al hacer con ella una web real, [jotis.me](https://www.jotis.me), del 31 de diciembre de 2026 al 1 de enero de 2027.

- **Versión:** `@jotis-me/react` y `@jotis-me/assets` 1.0.0-beta.0, la última de la etiqueta `beta` el 1 de enero de 2027.
- **Dónde:** Next.js 16.5.3, React 19.3.1, Tailwind 4.3.5. Dos idiomas, dos temas y una CSP con nonce.

## Qué se pide

Revisa cada punto contra el código y las normas de Regula. Di si es un fallo, si es a propósito o si no procede, y por qué. Las propuestas son ideas de quien la usa, no encargos: si hay una solución mejor o más pequeña, vale más. No cambies nada hasta que Jotis elija qué se hace.

Cada punto, salvo los de normas, lleva una marca:

- **Medido:** reproducido el 1 de enero de 2027 en una página de prueba, o leído en el paquete, en npm o en el MCP.
- **Visto:** pasó durante el trabajo y no se ha vuelto a reproducir.

## Lo primero

1. **Seguir el README instala otra versión.** Medido.
   - El README de la beta dice `bun add @jotis-me/react`, y eso trae la 0.31.0, que es la que tiene la etiqueta `latest`. El MCP ya describe la 1.0.0-beta.0.
   - Por lo mismo, `bun update --latest` baja de la beta a la 0.31.0 sin avisar (visto).
   - Propuesta: que el README de la beta diga `@jotis-me/react@beta` y avise de lo segundo.
2. **`Footer` mide 0 px de ancho dentro de una columna centrada.** Medido.
   - Con un padre `flex flex-col items-center` de 800 px, el pie mide 0 de ancho y sus enlaces se apilan fuera. La causa probable es su `@container`.
   - Se arregla desde fuera con `w-full`. Propuesta: que lo traiga puesto.
3. **`divide-border-secondary` pinta la raya en el color del texto.** Medido.
   - `divide-secondary` da el gris del borde, `rgb(228, 228, 231)`. `divide-border-secondary` da `rgb(24, 24, 27)`, casi negro, y nada avisa.
   - Propuesta: que funcionen las dos, o que la guía diga cuál es.
4. **`ScaledPreview` corta el contenido sin avisar.** Medido.
   - Con `contentHeight={200}` y un contenido de 500 px, lo que sobra desaparece.
   - Propuesta: un aviso en desarrollo cuando el contenido mida más.

## Ajustes en componentes

5. **`Footer` en `centered` pinta una raya sin nada debajo** cuando no recibe `copyright`, `legal` ni `social`. Medido: una caja vacía de 33 px con borde.
6. **`LinkCard` no tiene sitio para un icono.** Medido. Con un `AppIcon` de 32 px dentro de `title`, la descripción queda a 2 px. Propuesta: una prop `icon` o `media`.
7. **`LinkCard` y `Card` no se montan igual.** Medido. La primera recibe `title` y `description`; la segunda, `header` y `children`. En un catálogo donde unas tarjetas enlazan y otras no, hay que copiar a mano el aspecto.
8. **`ButtonGroup` se corta en el móvil.** Medido. Con cuatro opciones de una palabra, en 358 px, el contenido ocupa 402. Se puede deslizar, pero nada lo indica. Propuesta: un difuminado en el borde cortado.
9. **`BrowserFrame` sin `url` pone «jotis.me».** Medido. En una muestra inventada parece una página real del sitio. Propuesta: la barra vacía por defecto.
10. **`FeaturedIcon` en `brand` cambia de peso con el tema.** Medido. En claro es un tinte suave, `rgb(224, 231, 255)`; en oscuro, un morado macizo, `rgb(79, 57, 246)`. Uno solo queda bien; nueve en una lista pesan más que el texto.
11. **El `input` de `Toggle` no se puede pulsar en un test.** Medido con Playwright: el dibujo del interruptor lo tapa y `getByRole("switch").click()` falla por tiempo. Hay que pulsar la etiqueta. Pasó lo mismo con `RadioGroup` (visto).
12. **`LineChart` reserva 92 px bajo el dibujo** para el resultado de medir. Medido. En un panel parece un hueco. `interactive={false}` lo quita, pero cuesta descubrirlo: bastaría con decirlo en la guía.
13. **Los textos de `StreamAlert` se traducen aparte.** Visto. `RegulaMessages` no los cambia y hay que pasar `streamEventsEn` a cada uno. Está documentado y es por peso, pero es fácil dejar una frase en español.
14. **`Card` no tiene una forma de marcar «la actual».** Medido: no hay prop. Se hizo con `className="border-brand"`.
15. **`AnimatedNumber` no se mueve al cargar,** solo cuando cambia el valor. Visto. Puede ser a propósito, por STA-007.

## Piezas que faltan

Se buscaron en el MCP antes de hacerlas a mano y el 1 de enero seguían sin estar.

16. **Un selector de tema.** Está `useTheme`, pero el menú de claro, oscuro y sistema lo escribe cada app.
17. **Una envoltura para demostraciones.** STA-007 pide que un componente que se usa solo no reciba el foco, no se anuncie y se pueda parar. Cada app tiene que montarlo con `inert` y un botón propio.
18. **Una ficha de trabajo o de estudio,** con título, sitio, fechas y estado. `ActivityFeed` gira en torno al autor, `TeamMemberCard` es de personas y `ProgressSteps`, de procesos.
19. **Una línea de tiempo** para contar algo por fechas.
20. **Una cabecera de sección para portadas.** `SectionHeader` está pensada para ajustes y formularios, y su título queda pequeño.
21. **Una banda de lado a lado** con otro fondo.
22. **Una receta de web personal.** `product-home` es la más cercana, pero habla de precios y de empezar a usar el producto.
23. **Más logos de tecnología en `@jotis-me/assets`.** Visto: faltaban TypeScript, Bun, Next.js a color, PostgreSQL y Prisma, entre otros.

## Normas, herramientas y documentación

24. **Las comprobaciones no se publican.** Medido: el paquete no trae ninguna. Hubo que copiar nueve scripts con sus tests desde otro repositorio, y cada copia envejece por su cuenta. Fue lo que más tiempo llevó.
25. **Esas comprobaciones dan por hecho un monorepo.** Visto. `check-package-names` falla sin `workspaces`, `check-dev` exige `turbo run` y hay rutas `apps/web` escritas a mano.
26. **STK-005 no dice qué hace un repositorio de una sola aplicación.** Medido: se aplica a todos y solo habla de Turbo y workspaces.
27. **`check-dev` no lee bien los archivos con finales de línea de Windows.** Medido: con `AGENTS.md` en CRLF dice que no tiene comandos (AGT-001), y con el mismo archivo en LF pasa. Con el README ocurre igual (visto).
28. **`get_component` devuelve la ficha entera en una línea de JSON.** Medido. Para leer solo la guía o solo las props hay que cortarla. Propuesta: poder pedir una parte.
29. **`prose` se llama igual que la del plugin de tipografía de Tailwind.** Visto: con los dos puestos se pisan. Propuesta: avisarlo en la guía de instalación.
30. **`rounded-4xl` no existe.** Medido: la clase no hace nada. Si es a propósito, bastaría con decirlo en la guía de tokens.

## Lo que las normas y las guías no dejaron hacer

Esta parte es opinión de quien diseñó la web, con los enunciados leídos en el MCP el 1 de enero de 2027. Separa lo que parece demasiado estricto de lo que frenó con razón.

La idea de fondo: casi todo está escrito para las aplicaciones de la suite, que tienen que parecerse. Una web personal tiene que hacer lo contrario, y Regula no dice qué normas se aflojan ahí.

**Qué parte fue de las normas y qué parte de quien diseñó.** El primer diseño salió muy sobrio, y no todo es culpa de Regula. Lo hizo una IA (Claude), que leyó los consejos como prohibiciones:

- La receta dice que sobran las tarjetas de icono, título y frase «que no enseñan nada». Se entendió que sobraban todas, y también los iconos de las listas.
- La receta avisa de que es «un punto de partida, no una norma», y COL-002 y CPS-007 son recomendaciones (`should`). Se trataron como obligatorias.
- Ante la duda se quitó, porque quitar nunca incumple nada y decorar sí puede.

Lo último interesa a Regula: muchas normas dicen qué evitar y pocas dicen cuándo una página se ha quedado corta. Una IA que las siga al pie de la letra acabará casi siempre en lo soso. Propuesta: una norma o una lista de repaso para páginas de presentación que también avise de eso, por ejemplo cuando hay varias secciones seguidas de solo texto.

### Parecen demasiado estrictas para una web de presentación

31. **El color: BRA-003, COL-002 y TYP-001 juntas.** Una a una tienen sentido. Juntas dejan un índigo, casi todo gris y una sola letra con carácter.
    - **Qué pasó:** las dos caras de la portada, desarrollo y ciberseguridad, no podían tener cada una su aire. Se probó la segunda en blanco y negro y quedó plana. Al final solo cambian el contenido y el dibujo del fondo.
    - **Qué se propone:** que BRA-003 diga si vale para una web que no es una app de la suite, y si ahí se puede elegir otro color de marca. La herramienta ya existe: `brandCss`, que COL-009 reserva en su título para «el color de un cliente».
32. **STA-003 no distingue una portada de una pantalla de trabajo.** «Nunca por adorno» quita también una entrada suave que ocurre una sola vez.
    - **Qué pasó:** se fueron la cinta de logos, el contador y la entrada con desenfoque. Las dos primeras están bien quitadas. La tercera, no está tan claro.
    - **Qué se propone:** permitir en una portada una única entrada, corta, que no retrase la lectura y que no exista con movimiento reducido. STA-007 ya hace una excepción parecida para los componentes que se usan solos.
33. **BKG-003 trata peor al navegador que al portátil.** Una captura que sigue el tema y tiene el doble de píxeles vale en `LaptopMockup`, pero no en `BrowserFrame`.
    - **Qué pasó:** varias de las aplicaciones enseñadas son webs, y su marco natural era el navegador. Han acabado dentro de un portátil. Rehacerlas con componentes no siempre se puede: una está detrás de un inicio de sesión y otras no usan Regula.
    - **Qué se propone:** las mismas condiciones para los dos marcos, y que los componentes reales sean lo preferido, no lo único.

### No están mal, pero dejan un hueco

34. **Las guías dicen qué quitar y no con qué dar cuerpo.** La receta de portada avisa de que sobran las tarjetas de icono, título y frase. CPS-007 quita el adorno que no informa, y la guía de `Card`, las tarjetas que no separan nada.
    - **Qué pasó:** se cumplió, y el resultado fue una página de texto plano. Jotis la vio sosa y pidió decorarla. Hubo que volver a poner iconos y tarjetas.
    - **Qué se propone:** en la receta, dos o tres maneras buenas de presentar una lista de ideas, una experiencia o una formación.
35. **COL-002 no dice cómo contar.** Pide no pasar de «dos o tres manchas de marca» por pantalla.
    - **Qué pasó:** esta web la incumple ahora mismo. Las tarjetas de experiencia y formación enseñan seis `FeaturedIcon` de marca a la vez en un ordenador, y cuatro en un móvil. Se vio al escribir este informe; ninguna comprobación avisó.
    - **Qué se propone:** aclarar si seis iconos iguales son seis manchas o un grupo, y decir en la guía de `FeaturedIcon` qué color usar cuando se repite.
36. **TYP-003 no dice el tamaño del titular de una portada.** Da el del título de página en una app, `display-sm`, y el de una cifra. Aquí se eligió `display-lg` en móvil y `display-xl` en ordenador, a ojo.
37. **SEO-007 no pide que la imagen de compartir esté al día.** La de esta web enseñó el diseño antiguo hasta el último cambio y nada avisó. Aquí se ha resuelto haciendo la imagen con un script y una prueba que falla si cambian los textos de la primera pantalla. Puede servir como norma o como receta.
38. **CMP-010 obliga a cambiar la página alrededor.** Una pieza de directo va siempre en oscuro. En una tarjeta entre otras claras rompía la rejilla, y acabó en una banda propia. El resultado es mejor, pero la guía podría contarlo.

### Frenaron con razón

- **STA-007** obligó a poner un botón para parar la muestra que se usa sola, y a que no moleste a un lector de pantalla.
- **CPS-010** evitó que la primera pantalla saltara al cambiar de cara.
- **CPS-009** empujó a enseñar algo propio arriba. De ahí salió la conversación de la portada.
- **PRF-002** paró una idea que parecía buena y añadía peso: partir cada cara en su propio archivo.

## Preguntas

- **¿Es a propósito que `bg-brand-section` sea gris en oscuro?** Medido: `rgb(55, 42, 172)` en claro y `rgb(24, 24, 27)` en oscuro. Una franja de marca deja de serlo al cambiar de tema.
- **¿Cuánto pesa Regula?** La página entera lleva 324 kB de JavaScript comprimido. Incluye Next.js, React y las gráficas de una muestra, y no se ha medido qué parte es de Regula. Interesa saber cuánto añaden `Tabs`, `Dropdown`, `Button` y `Footer` en una página casi sin interacción.

## Lo que funciona y conviene no romper

- **Accesibilidad:** axe no encuentra fallos en la portada, en sus dos caras y en los dos temas.
- **CSP estricta:** ningún componente usado choca con una CSP sin `unsafe-inline` en los scripts.
- **Tema:** `ThemeScript` y `useTheme` funcionan a la primera, sin parpadeo y con nonce.
- **Sin JavaScript:** `Tabs` con `href`, `Disclosure` y `Message` siguen funcionando.
- **Capturas con tema:** `LaptopMockup` con `src` y `srcDark` solo descarga la que se ve.
- **`brandCss`:** cambia el color de marca de una página abierta con una llamada.
- **`LinkCard` con `preview` y `ScaledPreview`:** enseñan un producto con componentes de verdad.
- **Migración:** los nombres de los tokens coincidían con los de la web antigua, y salieron 1.800 líneas de CSS propio.
- **El MCP:** las recetas y las normas cambiaron decisiones antes de programar. La de portada quitó un fondo de adorno y ayudó a elegir una sola pieza propia.

## Qué no se ha probado

Un lector de pantalla real, Astro, las pantallas de trabajo (formularios largos, tablas grandes) y la mayoría de los 150 componentes.
