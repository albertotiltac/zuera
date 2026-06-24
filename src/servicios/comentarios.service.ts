import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GlobalService } from './global.service';
import { Observable, map, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ComentariosService {

  constructor(private http: HttpClient,
    private global: GlobalService) { }

    insert(evento: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const parametros = {
      token: this.global.token,
      tabla: 'comentarios',
      parametros: evento,
      clavecongreso: this.global.aplicacion
    };

    console.log(parametros);

    return this.http.post<any>(this.global.api + 'apigen/insert.php', parametros, { headers })
      .pipe(
        map(response => response),
        catchError(this.handleError)
      );
  }

  envia_comentario(registro: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const parametros = {
      email: 'alberto@tiltac.es',
      descripcion: registro.descripcion,
      categoria: registro.clavecategoria,
      imagen: registro.imagen,
      coordenadas: registro.corrdenadas,
      clavecongreso: this.global.aplicacion
    };

    return this.http.post<any>(this.global.api + 'comentario/envia_comentario.php', parametros, { headers })
      .pipe(
        map(response => response),
        catchError(this.handleError)
      );
  }

  allcategorias(clavecongreso: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const parametros = {
      token: this.global.token,
      clavecongreso: clavecongreso,
      dispositivo: this.global.guid,
      claveusuario: this.global.usuario,
    };

    return this.http.post<any>(this.global.api + 'comentario/listacategorias.php', parametros, { headers })
      .pipe(
        map(response => response),
        catchError(this.handleError)
      );
  }

  private handleError(error: any): Observable<never> {
    console.error('Ocurrió un error:', error);
    return throwError(() => error);
  }
}
