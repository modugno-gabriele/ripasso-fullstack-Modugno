import { Injectable } from '@angular/core';
import { Brano } from '../models/brano.model';

@Injectable({ providedIn: 'root' })
export class SelezioneService {
  brani: Brano[] = [];

  aggiungi(p: Brano) { this.brani.push(p); }
  get totale() {
    return this.brani.reduce((s, p) => s + p.durata_min, 0);
  }
  svuota() { this.brani = []; }
}
