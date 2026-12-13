import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Catalogo } from './pages/catalogo/catalogo';
import { FichaVehiculo } from './pages/ficha-vehiculo/ficha-vehiculo';
import { Inscripcion } from './pages/inscripcion/inscripcion';
import { GuiaEstilo } from './pages/guia-estilo/guia-estilo';
import { NoEncontrada } from './pages/no-encontrada/no-encontrada';

// Tabla de rutas: cada URL se asocia a un componente standalone.
// "title" cambia el título de la pestaña (ayuda a lectores de pantalla).
export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio | I Rally Classic Motor' },
  { path: 'catalogo', component: Catalogo, title: 'Catálogo | I Rally Classic Motor' },
  // :id es un parámetro: /catalogo/3 muestra la ficha del vehículo con id 3
  { path: 'catalogo/:id', component: FichaVehiculo, title: 'Ficha técnica | I Rally Classic Motor' },
  // loadComponent (carga diferida): el código de esta página, y el de Leaflet
  // que usa su mapa, solo se descarga cuando el usuario entra en ella.
  {
    path: 'itinerario',
    loadComponent: () => import('./pages/itinerario/itinerario').then((m) => m.Itinerario),
    title: 'Itinerario | I Rally Classic Motor',
  },
  { path: 'inscripcion', component: Inscripcion, title: 'Inscripción | I Rally Classic Motor' },
  { path: 'guia-estilo', component: GuiaEstilo, title: 'Guía de estilo | I Rally Classic Motor' },
  // Comodín: cualquier otra URL muestra la página 404. Siempre la última.
  { path: '**', component: NoEncontrada, title: 'Página no encontrada | I Rally Classic Motor' },
];