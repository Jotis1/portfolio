# Spec Delta

## Purpose

Cuenta en la portada quién es Jotis y lleva a lo que ha construido, sin obligar a recorrer la página para encontrarlo.

## ADDED Requirements

### Requirement: Presentación con las aplicaciones
La primera parte de la portada SHALL decir quién es Jotis y a qué se dedica, y SHALL enseñar las aplicaciones del hub con acceso directo a cada una.

#### Scenario: Entrar desde un ordenador
- **WHEN** se abre `/` en una ventana de 1440 por 900
- **THEN** se ven sin desplazarse el nombre, a qué se dedica y al menos una aplicación

#### Scenario: Abrir una aplicación
- **WHEN** se pulsa Iter en la portada
- **THEN** se abre `https://iter.jotis.me`

### Requirement: Resumen de la experiencia
La portada SHALL enseñar el puesto actual, con un enlace a la experiencia completa.

#### Scenario: Seguir leyendo
- **WHEN** se pulsa el enlace a la experiencia
- **THEN** se abre la página de experiencia en el mismo idioma

### Requirement: Contacto a la vista
La portada SHALL terminar con una invitación a escribir que enseñe el correo, GitHub y LinkedIn.

#### Scenario: Copiar o usar el correo
- **WHEN** se llega al final de la portada
- **THEN** la dirección de correo se lee completa y se puede pulsar

### Requirement: Datos que no caducan solos
La portada MUST NOT enseñar la edad ni recuentos que haya que actualizar a mano.

#### Scenario: Pasa un año sin tocar la web
- **WHEN** se visita la portada un año después del último cambio
- **THEN** ningún dato personal es falso solo por el paso del tiempo
