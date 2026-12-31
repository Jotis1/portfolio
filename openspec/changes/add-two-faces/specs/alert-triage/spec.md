## ADDED Requirements

### Requirement: Triaje de alertas de ejemplo
La cara de ciberseguridad SHALL tener una bandeja con alertas inventadas en la que quien visita decide, una a una, si la alerta es real o es actividad normal. Al decidir, SHALL verse si acertó y una explicación corta, en un sitio reservado desde el principio.

#### Scenario: Decidir una alerta
- **WHEN** alguien pulsa «Es real» en una alerta
- **THEN** ve si lo era y por qué, sin que la bandeja se mueva

#### Scenario: Con teclado
- **WHEN** alguien llega a una alerta con el tabulador y decide con la tecla Intro
- **THEN** el veredicto se marca, el foco sigue en el botón y un lector de pantalla anuncia la explicación

### Requirement: El triaje no usa datos reales
Las alertas del triaje MUST ser inventadas, y MUST NOT llevar nombres de personas, empresas, equipos ni direcciones.

#### Scenario: Revisión de los datos
- **WHEN** se leen las alertas de los catálogos de textos
- **THEN** ninguna lleva un nombre, un dominio o una dirección IP

### Requirement: El triaje no es un juego
El triaje MUST NOT tener temporizador, puntuación ni animaciones que empiecen solas.

#### Scenario: Sin tocar nada
- **WHEN** la cara de ciberseguridad termina de cargar y nadie toca nada
- **THEN** no hay ninguna animación en marcha
