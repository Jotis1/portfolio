# standards-compliance Specification

## Purpose

Qué comprueba el repositorio de las normas de Regula antes de aceptar un cambio.

## Requirements

### Requirement: Un único check obligatorio
La CI SHALL correr en cada PR y en cada push a `main`, y acabar en un job «CI» que falla si cualquier otro job falla, se cancela o se salta sin motivo.

#### Scenario: Falla un test
- **WHEN** un test del navegador falla en una PR
- **THEN** el job «CI» falla

### Requirement: Normas que una máquina puede ver
El repositorio SHALL comprobar con `bun run check` la estructura, la configuración de Biome y TypeScript, la tipografía de los textos, los colores fuera de los tokens y los avisos altos o críticos de las dependencias.

#### Scenario: Un color fuera de los tokens
- **WHEN** un fichero de `src/` usa `bg-indigo-600` o un color hexadecimal
- **THEN** `bun run check:colors` falla y dice dónde

### Requirement: Accesibilidad y seguridad en el navegador
Los tests del navegador SHALL pasar axe en cada página y en los dos temas, sin errores en la consola, y comprobar la CSP con un nonce distinto en cada respuesta.

#### Scenario: Página en oscuro
- **WHEN** se abre `/en` en el tema oscuro
- **THEN** axe no encuentra ninguna infracción

### Requirement: Peso y saltos de la página
Cada página SHALL caber en su presupuesto de `weight-budget.json`, y su desplazamiento acumulado al cargar MUST quedar por debajo de 0,1.

#### Scenario: La página engorda
- **WHEN** el JavaScript de `/` pasa de su límite
- **THEN** `bun run check:weight` falla

### Requirement: Commits
Los commits de una PR SHALL seguir Conventional Commits y no llevar puntos medios ni rayas.

#### Scenario: Commit con raya
- **WHEN** una PR trae un commit con una raya en el título
- **THEN** el job «Commits» falla
