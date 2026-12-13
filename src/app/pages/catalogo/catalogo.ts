import { Component, computed, inject, signal } from '@angular/core';
import { VehiculosService } from '../../services/vehiculos.service';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';
import { Categoria } from '../../models/vehiculo';

@Component({
  imports: [TarjetaVehiculo],
  selector: 'app-catalogo',
  styleUrl: './catalogo.scss',
  templateUrl: './catalogo.html',
})
export class Catalogo {
  private readonly vehiculos = inject(VehiculosService).obtenerTodos();

  // Opciones del desplegable de categoría
  protected readonly categorias: Categoria[] = ['Preguerra', 'Clásico', 'Youngtimer'];

  // ---------- Estado (signals) ----------
  // Lo que el usuario escribe en el buscador
  protected readonly busqueda = signal('');
  // Categoría elegida ('' = todas)
  protected readonly categoria = signal('');

  // ---------- Estado derivado (computed) ----------
  // Se recalcula SOLO cuando cambia busqueda() o categoria().
  // La vista se actualiza sola, sin escribir código extra.
  protected readonly vehiculosFiltrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const categoria = this.categoria();

    return this.vehiculos.filter((vehiculo) => {
      const nombre = `${vehiculo.marca} ${vehiculo.modelo}`.toLowerCase();
      const coincideTexto = nombre.includes(texto);
      const coincideCategoria = categoria === '' || vehiculo.categoria === categoria;
      return coincideTexto && coincideCategoria;
    });
  });

  // Vuelve a mostrar todos los vehículos
  limpiarFiltros(): void {
    this.busqueda.set('');
    this.categoria.set('');
  }
}
