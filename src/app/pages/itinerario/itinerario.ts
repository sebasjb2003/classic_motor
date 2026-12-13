import { Component, ElementRef, OnDestroy, afterNextRender, signal, viewChild } from '@angular/core';
import * as L from 'leaflet';
import rutaJson from '../../data/ruta.json';

// Un tramo de la ruta: su trazado real por carretera (lista de [lat, lng])
interface Tramo {
  nombre: string;
  tipo: 'regularidad' | 'enlace';
  km: number;
  puntos: [number, number][];
}

const tramos = rutaJson as Tramo[];

// Una actividad del cronograma
interface Actividad {
  hora: string; // formato HH:MM, se usa también en <time datetime>
  titulo: string;
  descripcion: string;
}

// Una etapa del mapa: coordenadas reales (latitud, longitud)
interface Etapa {
  numero: number;
  nombre: string;
  hora: string;
  descripcion: string;
  lat: number;
  lng: number;
}

@Component({
  imports: [],
  selector: 'app-itinerario',
  styleUrl: './itinerario.scss',
  templateUrl: './itinerario.html',
})
export class Itinerario implements OnDestroy {
  protected readonly programa: Actividad[] = [
    { hora: '08:00', titulo: 'Recepción y verificaciones', descripcion: 'Entrega de dorsales y revisión técnica en el paddock del Circuito del Jarama.' },
    { hora: '09:30', titulo: 'Briefing de pilotos', descripcion: 'Explicación del reglamento de regularidad y entrega del libro de ruta.' },
    { hora: '10:00', titulo: 'Tramo 1 · Jarama – Talamanca', descripcion: 'Primer tramo de regularidad, 29 km a una media impuesta de 45 km/h.' },
    { hora: '11:15', titulo: 'Tramo 2 · Talamanca – Patones', descripcion: 'Carreteras de montaña, 22 km con control secreto de paso.' },
    { hora: '12:30', titulo: 'Tramo 3 · Patones – El Atazar', descripcion: 'El tramo más técnico: 16 km de curvas junto al embalse.' },
    { hora: '14:00', titulo: 'Comida en Torrelaguna', descripcion: 'Parque cerrado en la plaza mayor y comida de hermandad.' },
    { hora: '16:00', titulo: 'Concentración histórica', descripcion: 'Regreso al circuito (32 km) y exposición estática abierta al público.' },
    { hora: '18:30', titulo: 'Entrega de premios', descripcion: 'Clasificación de regularidad y premio al concurso de elegancia.' },
  ];

  protected readonly etapas: Etapa[] = [
    { numero: 1, nombre: 'Circuito del Jarama', hora: '10:00', descripcion: 'Salida y llegada del rally', lat: 40.617, lng: -3.5854 },
    { numero: 2, nombre: 'Talamanca de Jarama', hora: '11:15', descripcion: 'Fin del tramo 1', lat: 40.7444, lng: -3.5109 },
    { numero: 3, nombre: 'Patones de Arriba', hora: '12:30', descripcion: 'Fin del tramo 2', lat: 40.8751, lng: -3.4682 },
    { numero: 4, nombre: 'El Atazar', hora: '13:15', descripcion: 'Fin del tramo 3, junto al embalse', lat: 40.9151, lng: -3.4658 },
    { numero: 5, nombre: 'Torrelaguna', hora: '14:00', descripcion: 'Comida y parque cerrado', lat: 40.8278, lng: -3.5373 },
  ];

  // Etapa seleccionada en la lista de botones (null = ninguna)
  protected readonly etapaActiva = signal<number | null>(null);

  // viewChild: referencia al <div #mapa> del HTML, donde Leaflet pinta el mapa
  private readonly contenedorMapa = viewChild.required<ElementRef<HTMLDivElement>>('mapa');
  private mapa?: L.Map;
  private marcadores: L.Marker[] = [];
  // Vigila el tamaño del <div> del mapa (ver crearMapa)
  private observador?: ResizeObserver;

  constructor() {
    // El mapa necesita que el <div> ya exista en la página:
    // afterNextRender se ejecuta justo después de pintar el HTML.
    afterNextRender(() => this.crearMapa());
  }

  private crearMapa(): void {
    // scrollWheelZoom: false -> la rueda del ratón hace scroll de la página, no zoom
    this.mapa = L.map(this.contenedorMapa().nativeElement, { scrollWheelZoom: false });

    // Capa base: las "baldosas" de OpenStreetMap
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; colaboradores de <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.mapa);

    // Un trazado por tramo. Los de regularidad, línea continua; los enlaces,
    // discontinua (clase --enlace). Los colores están en src/styles/_mapa.scss.
    // featureGroup junta todas las líneas para poder encuadrarlas a la vez.
    const trazado = L.featureGroup(
      tramos.map((tramo) =>
        L.polyline(tramo.puntos, {
          className: tramo.tipo === 'regularidad' ? 'mapa-ruta__linea' : 'mapa-ruta__linea mapa-ruta__linea--enlace',
        }).bindTooltip(`${tramo.nombre} · ${tramo.km} km`, { sticky: true }),
      ),
    ).addTo(this.mapa);

    // Un marcador numerado por etapa, con su ventana emergente (popup)
    this.marcadores = this.etapas.map((etapa) =>
      L.marker([etapa.lat, etapa.lng], {
        title: `${etapa.numero}. ${etapa.nombre}`,
        icon: L.divIcon({
          className: 'mapa-ruta__marcador',
          html: `<span>${etapa.numero}</span>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        }),
      })
        .bindPopup(`<strong>${etapa.numero}. ${etapa.nombre}</strong><br>${etapa.hora} h · ${etapa.descripcion}`)
        .addTo(this.mapa!),
    );

    // Encuadra el mapa para que se vea la ruta completa
    this.mapa.fitBounds(trazado.getBounds(), { padding: [24, 24] });

    // Leaflet calcula su tamaño una sola vez, al crearse. Si luego el <div> cambia
    // de tamaño (girar el móvil, redimensionar la ventana, cargar las fuentes...)
    // quedan zonas grises. ResizeObserver avisa del cambio e invalidateSize()
    // hace que Leaflet vuelva a medir y pinte lo que falta.
    this.observador = new ResizeObserver(() => this.mapa?.invalidateSize());
    this.observador.observe(this.contenedorMapa().nativeElement);
  }

  // Botón de la lista: vuela a la etapa y abre su popup
  verEtapa(etapa: Etapa): void {
    if (!this.mapa) return;
    this.etapaActiva.set(etapa.numero);

    // Si estaba volando hacia otra etapa, se para y se cierra su popup
    this.mapa.stop();
    this.mapa.closePopup();

    // El popup se abre cuando el vuelo termina (evento moveend). Si se abriera
    // durante el vuelo, Leaflet intentaría moverlo y el mapa daría tirones.
    this.mapa.once('moveend', () => this.marcadores[etapa.numero - 1]?.openPopup());
    this.mapa.flyTo([etapa.lat, etapa.lng], 13, { duration: 1 });
  }

  // Al salir de la página se destruye el mapa para liberar memoria
  ngOnDestroy(): void {
    this.observador?.disconnect();
    this.mapa?.remove();
  }
}
