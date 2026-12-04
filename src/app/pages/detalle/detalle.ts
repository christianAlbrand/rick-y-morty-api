
import { Component, OnInit, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';

import { ApiService } from '../../services/api';
import { Personaje } from '../../interfaces/personaje';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class DetalleComponent implements OnInit {

  id = input.required<string>();

  personaje = signal<Personaje | null>(null);
  cargando = signal(true);
  error = signal('');

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.api.getById(+this.id()).subscribe({

      next: (respuesta) => {
        this.personaje.set(respuesta);
        this.cargando.set(false);
      },

      error: () => {
        this.error.set('No se encontró el personaje solicitado.');
        this.cargando.set(false);
      }

    });
  }

  volver(): void {
    this.router.navigate(['/catalogo']);
  }
}
