## REMOVED Requirements

### Requirement: Contenido de la portada
**Reason**: La portada cambia de contenido y pierde el menú de secciones.
**Migration**: Lo sustituye «Recorrido de la portada».

## ADDED Requirements

### Requirement: Recorrido de la portada
La portada SHALL enseñar, en este orden, la presentación con el interruptor de caras, los bloques de la cara elegida, la experiencia, la formación y un texto sobre Jotis, con un solo `h1` y un `h2` por sección. No hay cabecera ni menú de secciones. Los textos SHALL ser los de `content.md`.

#### Scenario: Primera pantalla
- **WHEN** alguien abre `/`
- **THEN** ve quién es Jotis, el interruptor con «Desarrollo» elegido y la frase de esa cara, sin bajar

#### Scenario: Móvil
- **WHEN** la página se abre a 360 px de ancho
- **THEN** no hay desplazamiento horizontal

### Requirement: Dos caras en la misma página
La portada SHALL tener dos caras, desarrollo y ciberseguridad, con los mismos bloques en el mismo orden. Desarrollo es la cara por defecto. Cada cara SHALL tener su dirección, `/` y `/?view=security`, y la canónica de las dos MUST ser la de la portada.

#### Scenario: Cambiar de cara
- **WHEN** alguien pulsa «Ciberseguridad» en el interruptor
- **THEN** la dirección pasa a `/?view=security`, cambian la frase y los bloques de la cara, y la experiencia y el resto de lo común siguen igual

#### Scenario: Enlace directo
- **WHEN** alguien abre `/en?view=security`
- **THEN** ve la cara de ciberseguridad en inglés desde el primer momento

#### Scenario: Valor desconocido
- **WHEN** alguien abre `/?view=otra`
- **THEN** ve la cara de desarrollo

#### Scenario: Sin saltos
- **WHEN** alguien cambia de cara
- **THEN** el interruptor no cambia de sitio en la pantalla

### Requirement: La cara de ciberseguridad va en blanco y negro
La cara de ciberseguridad MUST NOT usar ningún token de color de marca en su contenido. SHALL funcionar en el tema claro y en el oscuro, y el cambio de cara MUST NOT cambiar el tema elegido.

#### Scenario: Tema claro
- **WHEN** alguien abre la cara de ciberseguridad con el tema claro
- **THEN** el contenido de la cara es negro y gris sobre blanco, sin índigo

#### Scenario: Tema elegido
- **WHEN** alguien con el tema claro cambia a la cara de ciberseguridad
- **THEN** la página sigue en claro

### Requirement: Privacidad del contenido
La portada MUST NOT asociar ningún incidente a una empresa, ni contar de un incidente más que qué fue y cómo acabó. MUST NOT enlazar a un currículum.

#### Scenario: Cosas que han pasado
- **WHEN** alguien lee «Cosas que han pasado»
- **THEN** cada hecho ocupa una línea y no nombra empresas, personas, direcciones ni fechas
