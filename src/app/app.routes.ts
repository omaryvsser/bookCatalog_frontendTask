import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'books',
    pathMatch: 'full'
  },

  {
    path: 'books',
    loadComponent: () => import('./components/books/book-list/book-list').then(m => m.BookList)
  },

  {
    path: 'books/new',
    loadComponent: () => import('./components/books/book-form/book-form').then(m => m.BookForm)
  },

  {
    path: 'books/:id',
    loadComponent: () => import('./components/books/book-details/book-details').then(m => m.BookDetails)
  },

  {
    path: 'orders',
    loadComponent: () => import('./components/orders/order-list/order-list').then(m => m.OrderList)
  },

  {
    path: 'orders/new',
    loadComponent: () => import('./components/orders/order-form/order-form').then(m => m.OrderForm)
  },

  {
    path: 'orders/:id',
    loadComponent: () => import('./components/orders/order-details/order-details').then(m => m.OrderDetails)
  }

];