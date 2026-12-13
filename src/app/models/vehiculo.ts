// Categorías posibles de un vehículo, según su época de fabricación.
// Al ser un tipo cerrado, TypeScript da error si se escribe otra.
export type Categoria = 'Preguerra' | 'Clásico' | 'Youngtimer';

// Forma que tiene cada vehículo del JSON (src/app/data/vehiculos.json)
export interface Vehiculo {
  id: number;
  marca: string;
  modelo: string;
  anio: number;
  categoria: Categoria;
  potencia: number; // en CV
  pais: string;
  piloto: string;
  historial: string;
  destacado: boolean; // true = aparece en Inicio
  imagen: string; // ruta dentro de /public
  alt: string; // texto alternativo de la imagen (accesibilidad)
}
