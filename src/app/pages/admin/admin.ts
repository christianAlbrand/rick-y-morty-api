
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class AdminComponent {

  hayCambios = false;

  contenido = signal('');

  detectarCambios(valor: string): void {
    this.contenido.set(valor);
    this.hayCambios = true;
  }

}
