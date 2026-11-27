import { Component, input } from '@angular/core';
import { Personaje } from '../../interfaces/personaje';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  imports: [],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class TarjetaComponent {
  personaje = input.required<Personaje>();
}