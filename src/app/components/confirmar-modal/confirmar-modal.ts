
import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-confirmar-modal',
  standalone: true,
  template: `
    <div class="modal-header">
      <h4 class="modal-title">Confirmar acción</h4>
      <button
        type="button"
        class="btn-close"
        aria-label="Cerrar"
        (click)="activeModal.dismiss()">
      </button>
    </div>

    <div class="modal-body">
      ¿Estás seguro de que deseas cerrar sesión?
    </div>

    <div class="modal-footer">
      <button
        type="button"
        class="btn btn-secondary"
        (click)="activeModal.dismiss()">
        Cancelar
      </button>

      <button
        type="button"
        class="btn btn-danger"
        (click)="activeModal.close(true)">
        Cerrar sesión
      </button>
    </div>
  `
})
export class ConfirmarModal {
  constructor(public activeModal: NgbActiveModal) {}
}
