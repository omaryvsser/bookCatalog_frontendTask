import { signal } from '@angular/core';

export type Screen =
  | 'book-list'
  | 'book-form'
  | 'book-details'
  | 'order-list'
  | 'order-form'
  | 'order-details';

export const currentScreen = signal<Screen>('book-list');
