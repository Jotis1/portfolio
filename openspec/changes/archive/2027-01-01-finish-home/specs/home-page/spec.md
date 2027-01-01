## ADDED Requirements

### Requirement: Contacto a la vista
La portada SHALL enseñar en la primera pantalla cómo escribir a Jotis y los enlaces a su GitHub y su LinkedIn, en las dos caras.

#### Scenario: En un móvil
- **WHEN** alguien abre la portada a 390 px de ancho
- **THEN** ve el enlace del correo sin bajar

### Requirement: Lo largo se pliega
«Cosas que han pasado» SHALL enseñar cinco hechos y plegar el resto, que se abre sin JavaScript.

#### Scenario: Abrir el resto
- **WHEN** alguien pulsa «Ver las otras 6»
- **THEN** ve los demás hechos debajo

### Requirement: Herramientas sin marca
La cara de ciberseguridad MUST NOT nombrar las marcas de las herramientas que protegen a la empresa. SHALL decir de qué tipo son.

#### Scenario: Con qué
- **WHEN** alguien lee «Con qué» en la cara de ciberseguridad
- **THEN** ve tipos de herramienta, sin el nombre de sus productos
