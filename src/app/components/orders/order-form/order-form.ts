import { Component, input, output, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Header } from '../../shared/header/header';
import { Book, OrderItem } from '../../../models';

@Component({
  selector: 'app-order-form',
  imports: [
  Header,
  FormsModule,
  MatCardModule,
  MatButtonModule,
  MatInputModule,
  MatFormFieldModule
  ],
  templateUrl: './order-form.html',
  styleUrl: './order-form.css',
})
export class OrderForm {

  books = input<Book[]>([]);

  cart = signal<OrderItem[]>([]);

  grandTotal = computed(()=> {
    return this.cart().reduce(
      (total, item) => total + item.subtotal,
      0
    );
  });

  addToCart(book: Book) {
    const orderQty = book.orderQuantity ?? 1;

    this.cart.update(cart => {
      const existingItem = cart.find(
        item => item.book.id === book.id
      );

      if (existingItem) {
        existingItem.quantity += orderQty;
        existingItem.subtotal =
          existingItem.quantity * book.price;
        return [...cart];
      }

      return [
        ...cart,
        {
          book: book,
          quantity: orderQty,
          subtotal: book.price * orderQty
        }
      ];
    });

    if (book.availableQuantity !== undefined) {
      book.availableQuantity -= orderQty;
    }
    book.orderQuantity = 1;

  }

  removeFromCart(item: OrderItem) {
    if (item.book.availableQuantity !== undefined) {
      item.book.availableQuantity += item.quantity;
    }

    this.cart.update(cart =>
      cart.filter(cartItem => cartItem.book.id !== item.book.id)
    );
  }

  placeNewOrder = output<OrderItem[]>();
  placeOrder() {
    this.placeNewOrder.emit(this.cart());
  }

  backToOrders = output<void>();
  goBack() {
    this.backToOrders.emit();
  }

}
