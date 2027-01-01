## MODIFIED Requirements

### Requirement: Nada se mueve solo
La portada MUST NOT tener animaciones de adorno. Solo la muestra de Regula puede usarse sola (STA-007): no recibe el foco ni se anuncia, tiene un botón para pararla, y con movimiento reducido no empieza.

#### Scenario: Al cargar
- **WHEN** la cara de ciberseguridad termina de cargar
- **THEN** no hay ninguna animación en marcha

#### Scenario: Parar la muestra
- **WHEN** alguien pulsa «Parar» en la muestra de Regula
- **THEN** la muestra deja de cambiar sola

#### Scenario: Movimiento reducido
- **WHEN** alguien con movimiento reducido abre la portada
- **THEN** la muestra de Regula está parada

## REMOVED Requirements

### Requirement: Contenido de la portada
**Reason**: La portada cambia de contenido y pierde el menú de secciones.
**Migration**: Lo sustituye «Recorrido de la portada».

## ADDED Requirements

### Requirement: Recorrido de la portada
La portada SHALL enseñar, en este orden, la presentación con el interruptor de caras, los bloques de la cara elegida, la experiencia, la formación y un texto sobre Jotis, con un solo `h1` y un `h2` por sección. No hay cabecera ni menú de secciones. Los textos SHALL ser los de `content.md`.

#### Scenario: Primera pantalla
- **WHEN** alguien abre `/`
- **THEN** ve quién es Jotis y el interruptor con «Desarrollo» elegido, sin bajar

#### Scenario: Móvil
- **WHEN** la página se abre a 360 px de ancho
- **THEN** no hay desplazamiento horizontal

### Requirement: Dos caras en la misma página
La portada SHALL tener dos caras, desarrollo y ciberseguridad, con los mismos bloques en el mismo orden. Desarrollo es la cara por defecto. Cada cara SHALL tener su dirección, `/` y `/?view=security`, y la canónica de las dos MUST ser la de la portada.

#### Scenario: Cambiar de cara
- **WHEN** alguien pulsa «Ciberseguridad» en el interruptor
- **THEN** la dirección pasa a `/?view=security`, cambian los bloques de la cara, y la experiencia y el resto de lo común siguen igual

#### Scenario: Enlace directo
- **WHEN** alguien abre `/en?view=security`
- **THEN** ve la cara de ciberseguridad en inglés desde el primer momento

#### Scenario: Valor desconocido
- **WHEN** alguien abre `/?view=otra`
- **THEN** ve la cara de desarrollo

#### Scenario: Sin saltos
- **WHEN** alguien cambia de cara
- **THEN** el interruptor no cambia de sitio en la pantalla

### Requirement: El tema no depende de la cara
El cambio de cara MUST NOT cambiar el tema elegido, y las dos caras SHALL funcionar en el tema claro y en el oscuro.

#### Scenario: Tema elegido
- **WHEN** alguien con el tema claro cambia a la cara de ciberseguridad
- **THEN** la página sigue en claro

### Requirement: Cada aplicación se enseña como lo que es
La cara de desarrollo SHALL enseñar Regula con componentes reales en un marco de navegador, las aplicaciones con web pública con una captura por tema, Scaena con una escena de directo real y Mandatum con una sesión real del juego en una terminal. Lo que es una muestra inventada SHALL decirlo al lado.

#### Scenario: Regula en el móvil
- **WHEN** alguien ve la cara de desarrollo a 390 px de ancho
- **THEN** el panel de Regula se ve entero, encogido como una pantalla, sin que sus piezas se apilen

#### Scenario: Capturas según el tema
- **WHEN** alguien ve la cara de desarrollo en el tema oscuro
- **THEN** las capturas son las del tema oscuro de cada aplicación

### Requirement: Privacidad del contenido
La portada MUST NOT asociar ningún incidente a una empresa, ni contar de un incidente más que qué fue y cómo acabó. MUST NOT enlazar a un currículum.

#### Scenario: Cosas que han pasado
- **WHEN** alguien lee «Cosas que han pasado»
- **THEN** cada hecho ocupa una línea y no nombra empresas, personas, direcciones ni fechas
