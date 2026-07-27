import { signal } from '@angular/core';
import { Order, OrderItem } from '../../models';
import { currentScreen } from '../../app.state';

// ── State ─────────────────────────────────────────────────────────────────────

export const orders = signal<Order[]>(
  [
  {
    id: 1001,
    date: '20 Jul 2026',
    items: [
      {
        book: {
          id: 1,
          title: 'Angular',
          isbn: '9780132350884',
          author: 'Omar Yasser',
          price: 550,
          availableQuantity: 15
        },
        quantity: 2,
        subtotal: 1100
      },
      {
        book: {
          id: 2,
          title: 'Java',
          isbn: '9781617293313',
          author: 'Yousef Ashraf',
          price: 650,
          availableQuantity: 4
        },
        quantity: 1,
        subtotal: 650
      }
    ],
    total: 1750
  },

  {
    id: 1002,
    date: '22 Jul 2026',
    items: [
      {
        book: {
          id: 3,
          title: 'Spring Boot',
          isbn: '9781617298691',
          author: 'Saad Salah',
          price: 720,
          availableQuantity: 0
        },
        quantity: 1,
        subtotal: 720
      }
    ],
    total: 720
  },

  {
    id: 1003,
    date: '24 Jul 2026',
    items: [
      {
        book: {
          id: 1,
          title: 'Angular',
          isbn: '9780132350884',
          author: 'Omar Yasser',
          price: 550,
          availableQuantity: 15
        },
        quantity: 1,
        subtotal: 550
      },
      {
        book: {
          id: 3,
          title: 'Spring Boot',
          isbn: '9781617298691',
          author: 'Saad Salah',
          price: 720,
          availableQuantity: 0
        },
        quantity: 2,
        subtotal: 1440
      }
    ],
    total: 1990
  }
]);

export const selectedOrder = signal<Order | null>(null);

// ── Business Functions ────────────────────────────────────────────────────────

export function openOrderDetails(order: Order): void {
  selectedOrder.set(order);
  currentScreen.set('order-details');
}

export function createOrder(cart: OrderItem[]): void {
  const newOrder: Order = {
    id: orders().length + 1,
    date: new Date().toLocaleDateString(),
    items: [...cart],
    total: cart.reduce((sum, item) => sum + item.subtotal, 0)
  };

  orders.update(o => [...o, newOrder]);
  selectedOrder.set(newOrder);
  currentScreen.set('order-details');
}
