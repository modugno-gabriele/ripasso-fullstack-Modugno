import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BranoService } from './services/brano-service';



@Component({
  imports: [RouterOutlet,RouterLink],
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
