import { Component } from '@angular/core';
import { BookList } from './components/books/book-list/book-list';
import { BookForm } from './components/books/book-form/book-form';
import { BookDetails } from './components/books/book-details/book-details';
import { OrderList } from './components/orders/order-list/order-list';
import { OrderForm } from './components/orders/order-form/order-form';
import { OrderDetails } from './components/orders/order-details/order-details';
import { currentScreen } from './app.state';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    BookList,
    BookForm,
    BookDetails,
    OrderList,
    OrderForm,
    OrderDetails
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentScreen = currentScreen;
}
