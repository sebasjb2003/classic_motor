import { Injectable } from '@angular/core';
import { Vehiculo } from '../models/vehiculo';
import vehiculosJson from '../data/vehiculos.json';

// Servicio: único punto de acceso a los datos de vehículos.
// Las páginas no leen el JSON directamente, se lo piden al servicio.
// Si mañana los datos vinieran de una API, solo cambiaría este archivo.
@Injectable({ providedIn: 'root' })
export class VehiculosService {
  // "as Vehiculo[]" le dice a TypeScript que el JSON cumple la interfaz
  private readonly vehiculos = vehiculosJson as Vehiculo[];

  obtenerTodos(): Vehiculo[] {
    return this.vehiculos;
  }

  obtenerDestacados(): Vehiculo[] {
    return this.vehiculos.filter((vehiculo) => vehiculo.destacado);
  }

  // Devuelve undefined si no existe ningún vehículo con ese id
  obtenerPorId(id: number): Vehiculo | undefined {
    return this.vehiculos.find((vehiculo) => vehiculo.id === id);
  }
}
