import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { GlobalService } from './global.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  

  constructor(
    private http: HttpClient,
    private global: GlobalService // si sigues usando un servicio global
  ) {}

  allfiltro(clavecongreso: any, clave: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const parametros = {
      token: this.global.token,
      clavecongreso: clavecongreso,
      clavepadre: clave
    };
    console.log('Parametros enviados:', parametros); // Agrega este log para depuración

    return this.http.post<any>(this.global.api + 'menu/listafiltro.php', parametros, { headers })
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
