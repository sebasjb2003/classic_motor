import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../services/vehiculos.service';

// Página de detalle: /catalogo/:id
@Component({
  selector: 'app-ficha-vehiculo',
  imports: [RouterLink],
  templateUrl: './ficha-vehiculo.html',
  styleUrl: './ficha-vehiculo.scss',
})
export class FichaVehiculo {
  private readonly vehiculosService = inject(VehiculosService);

  // El router rellena este input con el :id de la URL
  // (gracias a withComponentInputBinding en app.config.ts).
  // Llega como texto: "/catalogo/3" -> id() === '3'
  id = input.required<string>();

  // Si cambia el id en la URL, el vehículo se recalcula solo
  protected readonly vehiculo = computed(() =>
    this.vehiculosService.obtenerPorId(Number(this.id())),
  );
}
