
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Personaje } from '../../interfaces/personaje';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class TarjetaComponent {
  personaje = input.required<Personaje>();
}
