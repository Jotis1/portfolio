# Spec Delta

## Purpose

Reúne las aplicaciones de la suite jotis.me en un catálogo que dice qué hace cada una y si se puede usar.

## ADDED Requirements

### Requirement: Catálogo de aplicaciones
`/apps` SHALL enseñar cada aplicación publicada con su icono, su nombre, una frase que dice para qué sirve, su estado y su enlace.

#### Scenario: Catálogo inicial
- **WHEN** se abre `/apps`
- **THEN** aparecen Regula, Iter y Scaena, cada una con su propia descripción

### Requirement: Estado de cada aplicación
Cada aplicación SHALL tener uno de estos estados: abierta, acceso privado o en desarrollo. El estado MUST leerse como texto, no solo por el color.

#### Scenario: Aplicación de acceso privado
- **WHEN** una aplicación tiene acceso privado
- **THEN** la tarjeta lo dice antes de que se pulse el enlace

#### Scenario: Aplicación en desarrollo
- **WHEN** una aplicación está en desarrollo y no tiene dirección pública
- **THEN** la tarjeta aparece sin enlace

### Requirement: Enlaces que funcionan
Una aplicación abierta o de acceso privado MUST tener una dirección `https`.

#### Scenario: Aplicación abierta sin dirección
- **WHEN** se añade una aplicación abierta sin dirección
- **THEN** la comprobación de la PR falla e indica cuál es

### Requirement: Aplicaciones no publicadas
La web MUST NOT mencionar una aplicación privada o de un cliente que Jotis no haya decidido enseñar.

#### Scenario: Revisión del catálogo
- **WHEN** se publica la primera versión
- **THEN** ni las páginas ni los datos que llegan al navegador nombran aplicaciones distintas de Regula, Iter y Scaena
