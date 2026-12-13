import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Categoria } from '../../models/vehiculo';

// Formulario reactivo: las reglas de validación se definen aquí, en TypeScript,
// y el HTML solo se "engancha" a cada campo con formControlName.
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-inscripcion',
  styleUrl: './inscripcion.scss',
  templateUrl: './inscripcion.html',
})
export class Inscripcion {
  private readonly fb = inject(FormBuilder);

  protected readonly categorias: Categoria[] = ['Preguerra', 'Clásico', 'Youngtimer'];

  // true cuando la inscripción se ha enviado correctamente
  protected readonly enviado = signal(false);

  // Cada campo: [valor inicial, [validadores]]
  protected readonly formulario = this.fb.nonNullable.group({
    // --- Participante ---
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    // 9 cifras empezando por 6, 7, 8 o 9 (teléfono español)
    telefono: ['', [Validators.required, Validators.pattern(/^[6789]\d{8}$/)]],
    // --- Vehículo ---
    marca: ['', Validators.required],
    modelo: ['', Validators.required],
    // Solo se admiten vehículos fabricados entre 1900 y 1990
    anio: [1965, [Validators.required, Validators.min(1900), Validators.max(1990)]],
    categoria: ['', Validators.required],
    // El checkbox debe estar marcado (true)
    reglamento: [false, Validators.requiredTrue],
  });

  // Devuelve true si el campo es inválido Y el usuario ya lo ha tocado.
  // Así no se muestran errores nada más cargar la página.
  campoInvalido(campo: keyof typeof this.formulario.controls): boolean {
    const control = this.formulario.controls[campo];
    return control.invalid && control.touched;
  }

  enviar(): void {
    if (this.formulario.invalid) {
      // Marca todo como tocado para que aparezcan todos los errores
      this.formulario.markAllAsTouched();
      return;
    }
    // No hay servidor: mostramos el resultado por consola y un mensaje
    console.log('Inscripción enviada', this.formulario.getRawValue());
    this.enviado.set(true);
    this.formulario.reset();
  }

  nuevaInscripcion(): void {
    this.enviado.set(false);
  }
}
