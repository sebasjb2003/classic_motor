import { Component } from '@angular/core';

// Una actividad del programa
interface Actividad {
  hora: string; // formato HH:MM, se usa también en <time datetime>
  titulo: string;
  descripcion: string;
}

// Una etapa del mapa de la ruta (x, y = posición del punto en el SVG;
// etiquetaX, etiquetaY = dónde va el nombre, para que no pise las líneas)
interface Etapa {
  numero: number;
  nombre: string;
  x: number;
  y: number;
  etiquetaX: number;
  etiquetaY: number;
}

@Component({
  imports: [],
  selector: 'app-itinerario',
  styleUrl: './itinerario.scss',
  templateUrl: './itinerario.html',
})
export class Itinerario {
  protected readonly programa: Actividad[] = [
    { hora: '08:00', titulo: 'Recepción y verificaciones', descripcion: 'Entrega de dorsales y revisión técnica en el paddock del Circuito del Jarama.' },
    { hora: '09:30', titulo: 'Briefing de pilotos', descripcion: 'Explicación del reglamento de regularidad y entrega del libro de ruta.' },
    { hora: '10:00', titulo: 'Tramo 1 · Jarama – Talamanca', descripcion: 'Primer tramo de regularidad, 22 km a una media impuesta de 45 km/h.' },
    { hora: '11:15', titulo: 'Tramo 2 · Talamanca – Patones', descripcion: 'Carreteras de montaña, 18 km con control secreto de paso.' },
    { hora: '12:30', titulo: 'Tramo 3 · Patones – El Atazar', descripcion: 'El tramo más técnico: 25 km junto al embalse.' },
    { hora: '14:00', titulo: 'Comida en Torrelaguna', descripcion: 'Parque cerrado en la plaza mayor y comida de hermandad.' },
    { hora: '16:00', titulo: 'Concentración histórica', descripcion: 'Exposición estática abierta al público en el circuito.' },
    { hora: '18:30', titulo: 'Entrega de premios', descripcion: 'Clasificación de regularidad y premio al concurso de elegancia.' },
  ];

  // Coordenadas pensadas para un viewBox de 600 x 400
  protected readonly etapas: Etapa[] = [
    { numero: 1, nombre: 'Circuito del Jarama', x: 100, y: 330, etiquetaX: 100, etiquetaY: 372 },
    { numero: 2, nombre: 'Talamanca de Jarama', x: 220, y: 230, etiquetaX: 270, etiquetaY: 272 },
    { numero: 3, nombre: 'Patones', x: 400, y: 160, etiquetaX: 400, etiquetaY: 202 },
    { numero: 4, nombre: 'El Atazar', x: 520, y: 80, etiquetaX: 520, etiquetaY: 122 },
    { numero: 5, nombre: 'Torrelaguna', x: 220, y: 80, etiquetaX: 220, etiquetaY: 50 },
  ];

  // Convierte las etapas en el texto que pide el atributo "points" de <polyline>:
  // "100,330 220,230 400,160 ..."
  protected readonly puntosRuta = this.etapas.map((etapa) => `${etapa.x},${etapa.y}`).join(' ');
}
