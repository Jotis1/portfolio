# Spec Delta

## Purpose

Cuenta en la portada quién es Jotis y cómo ha llegado hasta aquí, y lleva a sus aplicaciones sin obligar a recorrer la página para encontrarlas.

## ADDED Requirements

### Requirement: Presentación con las aplicaciones
La primera parte de la portada SHALL decir quién es Jotis y a qué se dedica, y SHALL enlazar las aplicaciones del hub.

#### Scenario: Entrar desde un ordenador
- **WHEN** se abre `/` en una ventana de 1440 por 900
- **THEN** se ven sin desplazarse el nombre, a qué se dedica y al menos una aplicación

#### Scenario: Abrir una aplicación
- **WHEN** se pulsa Iter en la portada
- **THEN** se abre `https://iter.jotis.me`

### Requirement: Historia por capítulos
La portada SHALL contar la trayectoria de Jotis en orden, de los primeros bots a las aplicaciones de hoy. Cada capítulo SHALL enseñar algo de esa época, además de contarlo.

#### Scenario: Leer la historia
- **WHEN** se baja por la portada
- **THEN** los capítulos salen en orden y el recorrido acaba en las aplicaciones

#### Scenario: Cambiar el color
- **WHEN** se elige otro color en el capítulo de Regula
- **THEN** cambia el color de marca de toda la página, y al elegir el primero vuelve el de siempre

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
La portada MUST NOT enseñar la edad actual ni recuentos que haya que actualizar a mano.

#### Scenario: Pasa un año sin tocar la web
- **WHEN** se visita la portada un año después del último cambio
- **THEN** ningún dato personal es falso solo por el paso del tiempo
