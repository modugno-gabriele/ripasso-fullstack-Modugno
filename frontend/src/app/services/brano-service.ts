import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Brano } from '../models/brano.model';

@Service()
export class BranoService {
private http = inject(HttpClient);
  private url = '/api/brani';

  getBrani(): Observable<Brano[]> {
    return this.http.get<Brano[]>(this.url);
  }
  getBrano(id: number): Observable<Brano> {
    return this.http.get<Brano>(`${this.url}/${id}`);
   }}