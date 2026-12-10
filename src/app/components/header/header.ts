import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  // Estado del menú en móvil: true = desplegado, false = cerrado
  menuAbierto = signal(false);

  // Enlaces del menú: si hay que añadir una sección, se añade aquí
  enlaces = [
    { ruta: '/', texto: 'Inicio' },
    { ruta: '/catalogo', texto: 'Catálogo' },
    { ruta: '/itinerario', texto: 'Itinerario' },
    { ruta: '/inscripcion', texto: 'Inscripción' },
    { ruta: '/guia-estilo', texto: 'Guía de estilo' },
  ];

  alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  cerrarMenu(): void {
    this.menuAbierto.set(false);
  }
}