
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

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

  // Buscador
  nombre = signal('');
  busqueda = signal('');

  // Paginación
  pagina = signal(1);

  // Formulario POST
  titulo = signal('');
  contenido = signal('');

  enviando = signal(false);
  respuestaPost = signal<PostCreado | null>(null);
  errorPost = signal('');

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargarPersonajes();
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
    this.pagina.set(1);
    this.cargarPersonajes();
  }

  anterior(): void {
    if (this.info()?.prev) {
      this.pagina.update(p => p - 1);
      this.cargarPersonajes();
    }
  }

  siguiente(): void {
    if (this.info()?.next) {
      this.pagina.update(p => p + 1);
      this.cargarPersonajes();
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

      error: (err) => {
        this.errorPost.set('No se pudo enviar el formulario');
        this.enviando.set(false);
      }

    });
  }
}
