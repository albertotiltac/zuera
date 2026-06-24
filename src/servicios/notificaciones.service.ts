import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, catchError, throwError } from 'rxjs';
import { GlobalService } from './global.service';

@Injectable({
  providedIn: 'root'
})
export class NotificacionesService {

  
  

  constructor(
    private http: HttpClient,
    private global: GlobalService // si sigues usando un servicio global
  ) {}

  notificacionesdispositivo(clavecongreso: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const parametros = {
      token: this.global.token,
      clavecongreso: clavecongreso,
      dispositivo: this.global.guid
    };

    return this.http.post<any>(this.global.api + 'notificaciones/notificacionesdispositivo.php', parametros, { headers })
      .pipe(
        map(response => response),
        catchError(this.handleError)
      );
  }

   notificacionesdispositivopaginado(clavecongreso: any,pagina: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const parametros = {
      token: this.global.token,
      clavecongreso: clavecongreso,
      dispositivo: this.global.guid,
      pagina:pagina
    };

    return this.http.post<any>(this.global.api + 'notificaciones/notificacionesdispositivopaginado.php', parametros, { headers })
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
