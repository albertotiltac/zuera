import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, catchError, throwError } from 'rxjs';
import { GlobalService } from './global.service';

@Injectable({
  providedIn: 'root'
})
export class PatrocinadoresService {
  constructor(
    private http: HttpClient,
    private global: GlobalService // si sigues usando un servicio global
  ) {}

  all(clavecongreso: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const parametros = {
      token: this.global.token,
      clavecongreso: clavecongreso,
     
    };

    return this.http.post<any>(this.global.api + 'patrocinadores/listaimagen.php', parametros, { headers })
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
