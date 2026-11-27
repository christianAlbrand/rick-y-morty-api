import { Component } from '@angular/core';
import { ListaComponent } from './components/lista/lista';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}