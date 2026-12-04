import { trigger, state, style, transition, animate } from '@angular/animations';

export const menuLateral = trigger('menuLateral', [
  state('cerrado', style({
    transform: 'translateX(-100%)',
    opacity: 0
  })),

  state('abierto', style({
    transform: 'translateX(0)',
    opacity: 1
  })),

  transition('cerrado <=> abierto', [
    animate('400ms cubic-bezier(0.4, 0, 0.2, 1)')
  ])
]);