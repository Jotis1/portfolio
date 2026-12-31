# Spec Delta

## Purpose

Mantiene jotis.me accesible, segura, ligera y visible para los buscadores, y lo comprueba antes de fusionar cada cambio.

## ADDED Requirements

### Requirement: Accesibilidad
Cada página SHALL cumplir WCAG 2.2 AA en claro y en oscuro.

#### Scenario: Revisión automática
- **WHEN** axe revisa cada página en los dos temas y en los dos idiomas
- **THEN** no hay errores serios ni críticos

#### Scenario: Solo con el teclado
- **WHEN** se recorre una página con el tabulador
- **THEN** lo primero es un enlace para saltar al contenido, y todo control enseña su foco

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide menos movimiento
- **THEN** la web no anima su contenido

### Requirement: Cabeceras de seguridad
Cada página SHALL llevar una política de seguridad de contenido sin `unsafe-inline` ni `unsafe-eval` para los scripts, y MUST NOT poder incrustarse en otra web.

#### Scenario: Cabeceras de la portada
- **WHEN** se pide `/`
- **THEN** la respuesta lleva la política, HSTS, `nosniff`, la política de referencia y la de permisos

### Requirement: Buscadores y redes
Cada página SHALL tener título, descripción, dirección canónica, un solo `h1` y una imagen para compartir. El mapa del sitio MUST incluir todas las páginas en los dos idiomas.

#### Scenario: Mapa del sitio
- **WHEN** se pide `/sitemap.xml`
- **THEN** lista la portada, las aplicaciones y la experiencia, en español y en inglés

### Requirement: Rapidez
La web publicada SHALL estar dentro de los límites buenos de Core Web Vitals: LCP de 2,5 s, INP de 200 ms y CLS de 0,1 como máximo.

#### Scenario: Portada en un móvil
- **WHEN** Lighthouse mide la portada publicada con su perfil de móvil
- **THEN** el LCP no pasa de 2,5 s y el CLS no pasa de 0,1

### Requirement: Peso y estabilidad
Cada página SHALL respetar un límite de peso guardado en el repositorio y un desplazamiento visual (CLS) de 0,1 como máximo.

#### Scenario: Una página engorda
- **WHEN** una PR hace que una página pase de su límite
- **THEN** la comprobación falla e indica la página y el exceso

### Requirement: Comprobación antes de fusionar
Cada PR SHALL pasar el formato, los tipos, los tests, el build, la auditoría de dependencias y las pruebas en navegador, reunidos en un único resultado obligatorio.

#### Scenario: Falla una comprobación
- **WHEN** falla cualquiera de ellas
- **THEN** el resultado único aparece en rojo
