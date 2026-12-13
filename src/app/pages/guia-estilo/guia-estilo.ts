import { Component, inject } from '@angular/core';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';
import { VehiculosService } from '../../services/vehiculos.service';

// Guía de estilo: muestra en vivo los tokens de _variables.scss.
// El color y el valor de cada muestra NO se escriben aquí: los pone el
// SCSS (guia-estilo.scss) leyendo directamente las variables. Si cambias
// un color en _variables.scss, la guía se actualiza sola.
@Component({
  imports: [TarjetaVehiculo],
  selector: 'app-guia-estilo',
  styleUrl: './guia-estilo.scss',
  templateUrl: './guia-estilo.html',
})
export class GuiaEstilo {
  // Ejemplo real de tarjeta: el primer vehículo del JSON
  protected readonly vehiculoEjemplo = inject(VehiculosService).obtenerTodos()[0];

  // "clave" debe coincidir con la del mapa $paleta de guia-estilo.scss
  protected readonly colores = [
    { clave: 'green', variable: '$color-green', uso: 'Color de marca: cabecera y títulos' },
    { clave: 'green-dark', variable: '$color-green-dark', uso: 'Pie de página y degradados' },
    { clave: 'burgundy', variable: '$color-burgundy', uso: 'Acción principal y enlaces' },
    { clave: 'burgundy-dark', variable: '$color-burgundy-dark', uso: 'Hover de la acción principal' },
    { clave: 'leather', variable: '$color-leather', uso: 'Detalles y separadores cálidos' },
    { clave: 'leather-light', variable: '$color-leather-light', uso: 'Acentos sobre fondo oscuro' },
    { clave: 'chrome', variable: '$color-chrome', uso: 'Bordes metálicos' },
    { clave: 'chrome-dark', variable: '$color-chrome-dark', uso: 'Texto secundario' },
    { clave: 'cream', variable: '$color-cream', uso: 'Fondo general' },
    { clave: 'ink', variable: '$color-ink', uso: 'Texto principal' },
    { clave: 'gold', variable: '$color-gold', uso: 'Indicador de foco' },
    { clave: 'error', variable: '$color-error', uso: 'Errores de formulario' },
    { clave: 'success', variable: '$color-success', uso: 'Mensajes de éxito' },
  ];

  protected readonly espaciados = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'];

  protected readonly estados = [
    { clave: 'normal', nombre: 'Normal' },
    { clave: 'hover', nombre: 'Hover (ratón encima)' },
    { clave: 'active', nombre: 'Active (pulsado)' },
    { clave: 'focus', nombre: 'Focus (teclado)' },
    { clave: 'disabled', nombre: 'Deshabilitado' },
  ];

  protected readonly variantes = ['primario', 'secundario', 'claro'];
}
