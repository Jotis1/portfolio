# Informe de la beta de Regula

Para quien mantiene Regula. Recoge lo encontrado al hacer con ella una web real, [jotis.me](https://www.jotis.me), del 31 de diciembre de 2026 al 1 de enero de 2027.

- **Versión:** `@jotis-me/react` y `@jotis-me/assets` 1.0.0-beta.0, la última de la etiqueta `beta` el 1 de enero de 2027.
- **Dónde:** Next.js 16.5.3, React 19.3.1, Tailwind 4.3.5. Dos idiomas, dos temas y una CSP con nonce.

## Qué se pide

Revisa cada punto contra el código y las normas de Regula. Di si es un fallo, si es a propósito o si no procede, y por qué. Las propuestas son ideas de quien la usa, no encargos: si hay una solución mejor o más pequeña, vale más. No cambies nada hasta que Jotis elija qué se hace.

Cada punto lleva una marca:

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

## Preguntas

- **¿Es a propósito que `bg-brand-section` sea gris en oscuro?** Medido: `rgb(55, 42, 172)` en claro y `rgb(24, 24, 27)` en oscuro. Una franja de marca deja de serlo al cambiar de tema.
- **¿Cuánto pesa Regula?** La página entera lleva 324 kB de JavaScript comprimido. Incluye Next.js, React y las gráficas de una muestra, y no se ha medido qué parte es de Regula. Interesa saber cuánto añaden `Tabs`, `Dropdown`, `Button` y `Footer` en una página casi sin interacción.
- **¿Cómo se da carácter propio a dos partes de una misma página?** BRA-003 fija el color y TYP-001 reserva la letra de código.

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
