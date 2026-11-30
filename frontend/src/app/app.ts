import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BranoService } from './services/brano-service';
import { ListaBrani } from './pages/lista-brani/lista-brani';


@Component({
  imports: [RouterOutlet, ListaBrani],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
    constructor() {
    inject(BranoService).getBrani()
    .subscribe(dati => console.log('B', dati.length));
}
}
