
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ApiService } from '../../services/api';

import {
  Personaje,
  RespuestaApi,
  PostCreado
} from '../../interfaces/personaje';

import { TarjetaComponent } from '../tarjeta/tarjeta';

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [TarjetaComponent, FormsModule],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
})
export class ListaComponent implements OnInit {

  personajes = signal<Personaje[]>([]);
  info = signal<RespuestaApi['info'] | null>(null);

  cargando = signal(true);
  error = signal('');

  nombre = signal('');
  busqueda = signal('');

  pagina = signal(1);

  titulo = signal('');
  contenido = signal('');

  enviando = signal(false);
  respuestaPost = signal<PostCreado | null>(null);
  errorPost = signal('');

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      const numeroPagina = Number(params.get('pagina')) || 1;

      this.pagina.set(Math.max(1, numeroPagina));

      this.cargarPersonajes();

    });

  }

  cargarPersonajes(): void {

    this.cargando.set(true);
    this.error.set('');

    this.api.getAll(this.pagina(), this.busqueda()).subscribe({

      next: (respuesta) => {
        this.personajes.set(respuesta.results);
        this.info.set(respuesta.info);
        this.cargando.set(false);
      },

      error: (err) => {
        this.personajes.set([]);
        this.info.set(null);
        this.error.set(err.message);
        this.cargando.set(false);
      }

    });
  }

  buscar(): void {

    this.busqueda.set(this.nombre());

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { pagina: 1 },
      queryParamsHandling: 'merge'
    });

  }

  anterior(): void {

    if (this.info()?.prev) {

      const nuevaPagina = this.pagina() - 1;

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { pagina: nuevaPagina },
        queryParamsHandling: 'merge'
      });

    }

  }

  siguiente(): void {

    if (this.info()?.next) {

      const nuevaPagina = this.pagina() + 1;

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { pagina: nuevaPagina },
        queryParamsHandling: 'merge'
      });

    }

  }

  crearPost(): void {

    if (!this.titulo().trim() || !this.contenido().trim()) {
      this.errorPost.set('Completa todos los campos');
      return;
    }

    this.enviando.set(true);
    this.errorPost.set('');
    this.respuestaPost.set(null);

    const post = {
      title: this.titulo(),
      body: this.contenido(),
      userId: 1
    };

    this.api.crearPost(post).subscribe({

      next: (respuesta) => {
        this.respuestaPost.set(respuesta);
        this.enviando.set(false);
        this.titulo.set('');
        this.contenido.set('');
      },

      error: () => {
        this.errorPost.set('No se pudo enviar el formulario');
        this.enviando.set(false);
      }

    });

  }
}
