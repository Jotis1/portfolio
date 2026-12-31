# Spec Delta

## Purpose

Permite leer jotis.me en español o en inglés, con una dirección propia y estable para cada página en cada idioma.

## ADDED Requirements

### Requirement: Una dirección por idioma
Cada página SHALL existir en español, sin prefijo, y en inglés, bajo `/en`. El resto de la dirección MUST ser igual en los dos idiomas.

#### Scenario: La misma página en los dos idiomas
- **WHEN** se abren `/apps` y `/en/apps`
- **THEN** la primera está en español, la segunda en inglés, y cada una declara su idioma en el documento

#### Scenario: Prefijo del idioma por defecto
- **WHEN** se abre `/es/apps`
- **THEN** una redirección permanente lleva a `/apps`

### Requirement: Contenido completo en ambos idiomas
Todo texto visible, alternativo o de los metadatos SHALL estar en el idioma de la página. Los nombres propios y los nombres de tecnologías quedan igual.

#### Scenario: Falta una traducción
- **WHEN** un texto existe en español y no en inglés
- **THEN** la comprobación de la PR falla e indica cuál falta

### Requirement: Cambio de idioma
Cada página SHALL enlazar a su versión en el otro idioma.

#### Scenario: Cambiar desde una sección
- **WHEN** se está en `/experience` y se elige inglés
- **THEN** se abre `/en/experience`

### Requirement: El idioma lo decide la dirección
La web MUST NOT cambiar de idioma según el navegador ni según una cookie.

#### Scenario: Navegador en inglés
- **WHEN** alguien con el navegador en inglés abre `/`
- **THEN** ve la portada en español, con el enlace a la versión inglesa

### Requirement: Versiones enlazadas para buscadores
Cada página SHALL declarar las direcciones de sus versiones en español y en inglés, y la versión por defecto, que es la española.

#### Scenario: Metadatos de una página
- **WHEN** un buscador lee `/en/apps`
- **THEN** encuentra las alternativas `es`, `en` y `x-default`, y su dirección canónica es la inglesa
