
import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  private auth = inject(AuthService);
  private router = inject(Router);

  usuario = signal('');
  password = signal('');
  error = signal('');

  iniciarSesion(): void {

    const correcto = this.auth.login(
      this.usuario(),
      this.password()
    );

    if (correcto) {
      this.error.set('');
      this.router.navigate(['/admin']);
    } else {
      this.error.set('Usuario o contraseña incorrectos');
    }

  }
}
