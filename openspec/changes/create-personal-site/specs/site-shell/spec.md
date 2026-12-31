# Spec Delta

## Purpose

Da a todas las páginas de jotis.me la misma cabecera, el mismo pie, el tema y una respuesta clara cuando una dirección no existe o ha cambiado.

## ADDED Requirements

### Requirement: Cabecera común
Cada página SHALL llevar una cabecera con la marca «jotis.me», que lleva a la portada, y enlaces a aplicaciones y experiencia. La sección actual MUST distinguirse a la vista y para un lector de pantalla.

#### Scenario: Página de una sección
- **WHEN** se abre `/apps`
- **THEN** la cabecera marca «Aplicaciones» como página actual

#### Scenario: Pantalla estrecha
- **WHEN** se abre cualquier página en un móvil de 360 px de ancho
- **THEN** los enlaces están en un menú que se abre con el dedo o con el teclado, y la página no se desplaza en horizontal

### Requirement: Contacto en el pie
Cada página SHALL llevar un pie con el correo, GitHub y LinkedIn.

#### Scenario: Escribir un correo
- **WHEN** se pulsa el correo del pie
- **THEN** se abre un correo nuevo dirigido a `business@jotis.me`

### Requirement: Tema claro y oscuro
La web SHALL verse en claro o en oscuro según el sistema, y SHALL dejar elegir claro, oscuro o sistema. La elección MUST conservarse entre visitas.

#### Scenario: Primera visita con el sistema en oscuro
- **WHEN** alguien que no ha elegido tema entra con el sistema en oscuro
- **THEN** la página se pinta en oscuro desde el primer momento, sin parpadeo en claro

#### Scenario: Elección guardada
- **WHEN** alguien elige el tema claro y vuelve otro día con el sistema en oscuro
- **THEN** la web se ve en claro

### Requirement: Página no encontrada
Una dirección que no existe SHALL responder con un 404 y una página que lo explica y enlaza a la portada, con la cabecera y el pie de siempre.

#### Scenario: Dirección inexistente en inglés
- **WHEN** se abre `/en/nothing-here`
- **THEN** la respuesta es un 404, el texto está en inglés y el enlace lleva a `/en`

### Requirement: CV retirado
La web MUST NOT servir ni enlazar el CV en PDF.

#### Scenario: Direcciones antiguas del CV
- **WHEN** se abre `/cv` o `/cv.pdf`
- **THEN** la respuesta es un 404

### Requirement: Wiki retirada
La web MUST NOT servir la antigua wiki ni enlazarla.

#### Scenario: Dirección antigua de la wiki
- **WHEN** se abre `/wiki/naming-standard`
- **THEN** la respuesta es un 404 y no contiene nada de la página antigua
