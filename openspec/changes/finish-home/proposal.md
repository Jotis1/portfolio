# Terminar la portada

## Why

La portada ya enseña las aplicaciones, pero la experiencia, la formación y las listas seguían siendo texto plano, cada bloque de un alto. El contacto solo estaba en el pie, a varias pantallas en un móvil. Una auditoría del repositorio encontró además imágenes sin uso que seguían siendo públicas, un README desfasado y listas emparejadas por su orden sin nada que lo comprobase.

## What Changes

- La experiencia y la formación van en tarjetas del mismo alto, con icono, sitio y una etiqueta: los años, el tipo de estudio o que está en preparación.
- «Cómo trabajo», «Hasta dónde llego» y «En qué trabajo» llevan un `FeaturedIcon` por elemento.
- El correo, GitHub y LinkedIn están en la primera pantalla.
- «Cosas que han pasado» enseña cinco y pliega el resto.
- Las herramientas de seguridad se dicen por su tipo y no por su marca, porque la página nombra también la empresa.
- Se borran las imágenes de los proyectos antiguos y las opciones sin uso. Una prueba comprueba las listas emparejadas.

## Impact

- Specs: `home-page`.
- `main` exige el check «CI» desde el 2027-01-01 (ajuste de GitHub, fuera del código).
