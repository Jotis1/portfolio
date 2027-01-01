# Una primera pantalla con más gancho y su imagen para compartir

## Why

La primera pantalla decía «Soy Jotis» y dos líneas, con la mitad derecha vacía: no llamaba la atención. Y la imagen que sale al compartir el enlace era la de la web antigua.

## What Changes

- El título dice también qué hace Jotis: «Hago aplicaciones y freno ataques».
- Al lado, una conversación inventada con Jotis, distinta en cada cara. Es la única pieza propia de esa pantalla, como pide la receta de portada de Regula.
- La imagen de compartir es una captura de la primera pantalla, una por idioma. La hace `scripts/capture-share.ts`.
- Una prueba falla si cambian los textos de esa pantalla y no se repite la captura. `AGENTS.md` lo pide también para los cambios de diseño, que la prueba no ve.

## Impact

- Specs: `home-page`.
