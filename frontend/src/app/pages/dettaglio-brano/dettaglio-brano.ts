import { Component, inject,signal,OnInit} from '@angular/core';
import { RouterLink } from '@angular/router';
import { BranoService } from '../../services/brano-service';
import { ActivatedRoute } from '@angular/router';
import { Brano } from '../../models/brano.model';
import { SelezioneService } from '../../services/selezione-service';

@Component({
  imports: [RouterLink],
  selector: 'app-dettaglio-brano',
  styleUrl: './dettaglio-brano.css',
  templateUrl: './dettaglio-brano.html',
})
export class DettaglioBrano implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(BranoService);
  brano = signal<Brano | null>(null);
  errore = signal('');
  selezione = inject(SelezioneService);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getBrano(id).subscribe({
      next: p => this.brano.set(p),
      error: e => this.errore.set(e.status === 404
                    ? 'Brano inesistente' : 'Errore server')
    });
  }
}
