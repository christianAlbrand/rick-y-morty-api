import { Component, inject } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';

import {
  NgbCollapse,
  NgbDropdownModule,
  NgbModal
} from '@ng-bootstrap/ng-bootstrap';

import { ConfirmarModal } from './components/confirmar-modal/confirmar-modal';
import { AuthService } from './services/auth';
import { menuLateral } from './animations/menu-lateral';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    NgbCollapse,
    NgbDropdownModule
  ],
  animations: [menuLateral],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  auth = inject(AuthService);

  private router = inject(Router);
  private modalService = inject(NgbModal);

  menuCerrado = true;
  menuLateralAbierto = false;

  cerrarMenu(): void {
    this.menuCerrado = true;
  }

  abrirMenuLateral(): void {
    this.menuLateralAbierto = !this.menuLateralAbierto;
  }

  cerrarMenuLateral(): void {
    this.menuLateralAbierto = false;
  }

  navegarYcerrar(): void {
    this.cerrarMenuLateral();
    this.cerrarMenu();
  }

  confirmarCerrarSesion(): void {
    const modalRef = this.modalService.open(ConfirmarModal, {
      centered: true
    });

    modalRef.result.then(
      (confirmado) => {
        if (confirmado) {
          this.cerrarSesion();
        }
      },
      () => {}
    );
  }

  cerrarSesion(): void {
    this.auth.logout();
    this.cerrarMenu();
    this.cerrarMenuLateral();
    this.router.navigate(['/inicio']);
  }
}