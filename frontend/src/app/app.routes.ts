import { Routes } from '@angular/router';
import { ListaBrani } from './pages/lista-brani/lista-brani';
import { DettaglioBrano } from './pages/dettaglio-brano/dettaglio-brano';
import { Selezione } from './pages/selezione/selezione';

export const routes: Routes = [
  { path: '',             component: ListaBrani },
  { path: 'brano/:id', component: DettaglioBrano },
  { path: 'selezione',     component: Selezione },
  { path: '**',           redirectTo: '' }
];