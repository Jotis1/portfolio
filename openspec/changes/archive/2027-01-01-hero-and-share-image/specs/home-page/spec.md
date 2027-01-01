## ADDED Requirements

### Requirement: Conversación de la primera pantalla
La primera pantalla SHALL enseñar una conversación con Jotis distinta en cada cara, y decir que es inventada. MUST NOT contar un caso real.

#### Scenario: Cambiar de cara
- **WHEN** alguien pasa de «Desarrollo» a «Ciberseguridad»
- **THEN** la conversación cambia y el interruptor no se mueve

### Requirement: Imagen para compartir
Cada idioma SHALL tener su imagen de 1200 por 630 px, que es una captura de su primera pantalla. Si esa pantalla cambia, la imagen MUST repetirse en el mismo cambio.

#### Scenario: Textos cambiados sin repetir la imagen
- **WHEN** alguien cambia un texto de la primera pantalla y no repite la captura
- **THEN** los tests fallan y dicen qué comando ejecutar
