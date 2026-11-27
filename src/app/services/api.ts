
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

import {
  Personaje,
  RespuestaApi,
  NuevoPost,
  PostCreado
} from '../interfaces/personaje';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private http = inject(HttpClient);

  private url = 'https://rickandmortyapi.com/api/character';

  getAll(pagina = 1, nombre = ''): Observable<RespuestaApi> {

    let params = new HttpParams()
      .set('page', pagina);

    if (nombre.trim()) {
      params = params.set('name', nombre.trim());
    }

    return this.http.get<RespuestaApi>(this.url, { params }).pipe(
      catchError(err => {
        console.error(err);

        return throwError(() =>
          new Error('No se pudo obtener la información')
        );
      })
    );
  }

  getById(id: number): Observable<Personaje> {
    return this.http.get<Personaje>(`${this.url}/${id}`);
  }

  crearPost(post: NuevoPost): Observable<PostCreado> {
    return this.http.post<PostCreado>(
      'https://jsonplaceholder.typicode.com/posts',
      post
    );
  }
}
