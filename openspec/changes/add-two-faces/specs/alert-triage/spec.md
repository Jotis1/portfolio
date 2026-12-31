## ADDED Requirements

### Requirement: Triaje de alertas de ejemplo
La cara de ciberseguridad SHALL tener una bandeja con alertas inventadas en la que quien visita decide, una a una, si la alerta es real o es actividad normal. Al decidir, SHALL verse si acertó y una explicación corta.

#### Scenario: Decidir una alerta
- **WHEN** alguien elige una alerta y pulsa «Es real»
- **THEN** ve si lo era y por qué, sin que el resto de la página se mueva

#### Scenario: Con teclado
- **WHEN** alguien recorre la bandeja con el tabulador y decide con la tecla Intro
- **THEN** puede completar el triaje entero, y un lector de pantalla anuncia la explicación

### Requirement: El triaje no usa datos reales
Las alertas del triaje MUST ser inventadas, y MUST NOT llevar nombres de personas, empresas, equipos ni direcciones reales.

#### Scenario: Revisión de los datos
- **WHEN** se leen las alertas de `src/data/security.ts`
- **THEN** ninguna lleva un nombre, un dominio o una dirección IP real

### Requirement: El triaje no se mueve solo
El triaje MUST NOT tener temporizador, puntuación ni animaciones que empiecen sin una acción de quien visita.

#### Scenario: Sin tocar nada
- **WHEN** la cara de ciberseguridad termina de cargar y nadie toca nada
- **THEN** no hay ninguna animación en marcha
