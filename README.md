# I Rally & Concentración Histórica Classic Motor

Web oficial del I Rally & Concentración Histórica Classic Motor, organizada por Classic Motor Club.
Trabajo evaluable DIW-T1 (DAW · Joyfe).

- **Repositorio:** https://github.com/sebasjb2003/classic_motor
- **Aplicación desplegada:** https://sebasjb2003.github.io/classic_motor/

## Tecnologías

- **Angular 22** con componentes **standalone** (sin NgModules).
- Enrutado con **`provideRouter`** (`src/app/app.config.ts` y `src/app/app.routes.ts`).
- **Signals** (`signal`, `computed`, `input`) para el filtrado del catálogo y el estado de los componentes.
- Datos desde un **JSON local** (`src/app/data/vehiculos.json`) a través de `VehiculosService`.
- **SCSS modular** con tokens en `src/styles/_variables.scss`, mixins de media queries en `_mixins.scss` y metodología **BEM**.
- Maquetación con **Flexbox** y **CSS Grid**, **mobile-first** con puntos de ruptura en **375px, 768px y 1440px**.
- Accesibilidad: HTML5 semántico, `lang="es"`, `alt` en todas las imágenes, `:focus-visible`, `aria-*` en formularios y filtros.

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Banner del evento, vehículos destacados y mapa del punto de encuentro |
| `/catalogo` | Catálogo filtrable por texto y categoría (signals) |
| `/catalogo/:id` | Ficha técnica del vehículo (año, categoría, potencia, historial) |
| `/itinerario` | Cronograma de la jornada y mapa SVG de las etapas |
| `/inscripcion` | Formulario reactivo con validación de campos |
| `/guia-estilo` | Guía de estilo con paleta, tipografía, espaciados, botones y componentes |

## Ejecución en local

```bash
npm install
npm start
```

Abrir http://localhost:4200/

## Uso de herramientas de apoyo e IA

- **Herramientas consultadas:** Claude Code (modelo Claude Opus 5.5, de Anthropic) como asistente de programación.
  Como referencia de estructura se consultó el repositorio público
  [defensas-DAW/classic-motor-club](https://github.com/defensas-DAW/classic-motor-club), sin copiar su código.
- **Áreas donde ayudó:**
  - Estilos base (`_base.scss`), botones (`_botones.scss`), formularios (`_formularios.scss`) y mixin de contenedor.
  - Mock JSON de vehículos, interfaz `Vehiculo` y `VehiculosService`.
  - Ilustraciones SVG de los vehículos (`public/images/vehiculos/`).
  - Páginas de Inicio, Catálogo (filtro con `signal` y `computed`), Ficha técnica, Itinerario, Inscripción, Guía de estilo y 404.
  - Despliegue en GitHub Pages.
- **Validaciones realizadas:**
  - Compilación de producción (`ng build`) sin errores ni avisos en cada commit.
  - Pruebas del filtro del catálogo y de la validación del formulario con Vitest.
  - Revisión visual de todas las páginas a 375px, 768px y 1440px.
  - Revisión del código de cada commit para poder explicarlo y modificarlo.

## Créditos

Las ilustraciones de los vehículos son dibujos SVG propios creados para este proyecto.
El mapa del punto de encuentro es de © colaboradores de OpenStreetMap.

## Cláusula

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
