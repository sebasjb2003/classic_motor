import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../services/vehiculos.service';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';

@Component({
  imports: [RouterLink, TarjetaVehiculo],
  selector: 'app-inicio',
  styleUrl: './inicio.scss',
  templateUrl: './inicio.html',
})
export class Inicio {
  // inject(): pide a Angular la instancia única del servicio
  private readonly vehiculosService = inject(VehiculosService);

  // Solo los vehículos con "destacado": true en el JSON
  protected readonly destacados = this.vehiculosService.obtenerDestacados();
}
