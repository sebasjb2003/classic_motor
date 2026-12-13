import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehiculo } from '../../models/vehiculo';

// Tarjeta reutilizable: la usan Inicio (destacados) y Catálogo.
// Recibe el vehículo desde el componente padre con input().
@Component({
  selector: 'app-tarjeta-vehiculo',
  imports: [RouterLink],
  templateUrl: './tarjeta-vehiculo.html',
  styleUrl: './tarjeta-vehiculo.scss',
})
export class TarjetaVehiculo {
  // input.required: el padre está obligado a pasarlo -> [vehiculo]="..."
  // Es una signal, por eso en el HTML se lee como vehiculo()
  vehiculo = input.required<Vehiculo>();
}
