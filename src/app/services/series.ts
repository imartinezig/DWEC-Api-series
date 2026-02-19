import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Serie {
  id?: number;
  titulo: string;
  directora: string;
  puntuacion: number;
}

@Injectable({
  providedIn: 'root',
})
export class SeriesService {

  private url = 'https://peticiones.online/api/series';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any> {
    return this.http.get(this.url);
  }

  create(payload: any): Observable<any> {
    return this.http.post(this.url, payload);
  }
}
