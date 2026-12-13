import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Se muestra con la ruta comodín '**' (cualquier URL que no exista)
@Component({
  imports: [RouterLink],
  selector: 'app-no-encontrada',
  styleUrl: './no-encontrada.scss',
  templateUrl: './no-encontrada.html',
})
export class NoEncontrada {}
