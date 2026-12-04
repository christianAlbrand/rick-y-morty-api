
import { CanDeactivateFn } from '@angular/router';

import { AdminComponent } from '../pages/admin/admin';

export const cambiosGuard: CanDeactivateFn<AdminComponent> = (comp) => {

  return comp.hayCambios
    ? confirm('¿Deseas salir sin guardar?')
    : true;

};
