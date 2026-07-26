import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookList } from './components/books/book-list/book-list';
import { BookForm } from './components/books/book-form/book-form';
import { BookDetails } from './components/books/book-details/book-details';
import { OrderDetails } from './components/orders/order-details/order-details';
import { OrderForm } from './components/orders/order-form/order-form';
import { OrderList } from './components/orders/order-list/order-list';
import { Book, Order, OrderItem } from './models';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,
    BookList,
    BookForm,
    BookDetails,
    OrderDetails,
    OrderForm,
    OrderList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  books = signal<Book[]>([
    {
      id: 1,
      title: 'Angular',
      isbn: '9780132350884',
      author: 'Omar Yasser',
      price: 550,
      availableQuantity: 15,
      orderQuantity: 1
    },
    {
      id: 2,
      title: 'Java',
      isbn: '9781617293313',
      author: 'Yousef Ashraf',
      price: 650,
      availableQuantity: 4,
      orderQuantity: 1
    },
    {
      id: 3,
      title: 'Spring Boot',
      isbn: '9781617298691',
      author: 'Saad Salah',
      price: 720,
      availableQuantity: 0,
      orderQuantity: 1
    }
  ]);

  orders = signal<Order[]>([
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

  currentScreen = signal<
    'book-list'| 'book-form'
    | 'book-details'| 'order-list'
    | 'order-form'| 'order-details'>('book-list');

  selectedBook: Book | null = null; // (View)
  editingBook: Book | null = null; // (Edit)

  onSaveBook(book: Book) {

    if (this.editingBook) {

      this.books.update(oldBooks =>
        oldBooks.map(oldBook =>
          oldBook.id === this.editingBook!.id
            ? {
                ...book,
                id: this.editingBook!.id
              }
            : oldBook
        )
      );

    } else {

      this.books.update(oldBooks => [
        ...oldBooks,
        {
          ...book,
          id: oldBooks.length + 1
        }
      ]);

    }

    this.editingBook = null;
    this.currentScreen.set('book-list');

  }

  openBookDetails(book: Book) {
    this.selectedBook = book;
    this.currentScreen.set('book-details');
  }

  openEditBook(book: Book) {
    this.editingBook = book;
    this.currentScreen.set('book-form');
  }

  deleteBook(id: number) {
    this.books.update(oldBooks =>
      oldBooks.filter(book => book.id !== id)
    );
  }

  cancelForm() {
    this.editingBook = null;
    this.currentScreen.set('book-list');
  }

  selectedOrder = signal<Order | null>(null);

  openOrderDetails(order: Order) {
    this.selectedOrder.set(order);
    this.currentScreen.set('order-details');
  }

  createOrder(cart: OrderItem[]) {

  const newOrder: Order = {
    id: this.orders().length + 1,
    date: new Date().toLocaleDateString(),

    items: [...cart],

    total: cart.reduce(
      (sum, item) => sum + item.subtotal,
      0
    )
  };

  this.orders.update(orders => [
    ...orders,
    newOrder
  ]);

  this.selectedOrder.set(newOrder);

  this.currentScreen.set('order-details');

}




}
