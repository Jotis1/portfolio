# Spec Delta

## Purpose

Cuenta la trayectoria profesional de Jotis: dónde ha trabajado, de qué y desde cuándo.

## ADDED Requirements

### Requirement: Puestos publicados
La página SHALL enseñar dos puestos en Becall: jefe de ciberseguridad en España y desarrollador sénior, desde septiembre de 2024, y desarrollador de software júnior, de septiembre de 2023 a septiembre de 2024.

#### Scenario: Leer la trayectoria
- **WHEN** se abre `/experience`
- **THEN** aparecen los dos puestos, se ve el paso de júnior a sénior en un año, y no aparece la tienda de gymkhanas

### Requirement: Trayectoria
`/experience` SHALL enseñar cada puesto con la empresa, el cargo, lo que hizo y sus fechas, del más reciente al más antiguo.

#### Scenario: Puesto actual
- **WHEN** un puesto no tiene fecha de fin
- **THEN** aparece como actual, primero en la lista

### Requirement: Fechas correctas en cada idioma
Las fechas SHALL enseñarse con mes y año, en el idioma de la página, y MUST ser las mismas en cualquier zona horaria.

#### Scenario: Puesto que empieza en septiembre de 2024
- **WHEN** se consulta en español y en inglés
- **THEN** se lee septiembre de 2024 en los dos
