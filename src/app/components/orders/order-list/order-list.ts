import { Component, input, output } from '@angular/core';
import { Header } from '../../shared/header/header';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { Order } from '../../../models';

@Component({
  selector: 'app-order-list',
  imports: [
  Header,
  MatCardModule,
  MatButtonModule,
  MatTableModule
],
  templateUrl: './order-list.html',
  styleUrl: './order-list.css',
})
export class OrderList {
  orders = input<Order[]>([]);

  viewOrder = output<Order>();
  openOrderDetails(order: Order) {
    this.viewOrder.emit(order);
  }

  newOrder = output<void>();
  openNewOrder() {
    this.newOrder.emit();
  }

  backToBooks = output<void>();
  goToBooks() {
    this.backToBooks.emit();
  }

}
