# home-page Specification

## Purpose

Qué enseña la única página de jotis.me y cómo se comporta.

## Requirements

### Requirement: Una sola página en dos idiomas
El sitio SHALL servir la portada en español en `/` y en inglés en `/en`, con el atributo `lang`, la dirección canónica y los `hreflang` de cada idioma. El idioma del navegador MUST NOT cambiar la página.

#### Scenario: Cambiar de idioma
- **WHEN** alguien abre `/` y pulsa «English»
- **THEN** llega a `/en`, con `lang="en"` y el título en inglés

#### Scenario: Dirección antigua con prefijo
- **WHEN** alguien pide `/es`
- **THEN** recibe una redirección permanente a `/`

### Requirement: Contenido de la portada
La portada SHALL enseñar, en este orden, la presentación, las tecnologías, la experiencia, los proyectos y un texto sobre Jotis, con un solo `h1` y un `h2` por sección. No hay cabecera: la marca y el menú de secciones van a un lado en pantallas anchas.

#### Scenario: Menú de secciones
- **WHEN** alguien pulsa «Proyectos» en el menú lateral
- **THEN** la página baja a esa sección y el menú la marca como la actual

#### Scenario: Móvil
- **WHEN** la página se abre a 360 px de ancho
- **THEN** no hay desplazamiento horizontal

### Requirement: Nada se mueve solo
La portada MUST NOT tener animaciones que empiecen sin que la persona haga nada.

#### Scenario: Al cargar
- **WHEN** la página termina de cargar
- **THEN** no hay ninguna animación en marcha

### Requirement: Tema
La persona SHALL poder elegir entre el tema del sistema, el claro y el oscuro, y su elección se conserva al recargar.

#### Scenario: Elegir el claro con el sistema en oscuro
- **WHEN** alguien elige «Claro» y recarga
- **THEN** la página sigue en claro

### Requirement: Lo que no existe
Toda dirección que no sea la portada SHALL responder 404 con una página en el idioma de su dirección y un enlace a la portada. `/cv` y `/cv.pdf` MUST NOT existir.

#### Scenario: Pedir el currículum
- **WHEN** alguien pide `/cv` o `/cv.pdf`
- **THEN** recibe un 404
