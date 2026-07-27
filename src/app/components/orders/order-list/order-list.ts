import { Component } from '@angular/core';
import { Header } from '../../shared/header/header';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { Order } from '../../../models';
import { orders, openOrderDetails } from '../order.store';
import { currentScreen } from '../../../app.state';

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

  // Read directly from the order store — no input() needed
  orders = orders;

  openOrderDetails(order: Order) {
    openOrderDetails(order);
  }

  openNewOrder() {
    currentScreen.set('order-form');
  }

  goToBooks() {
    currentScreen.set('book-list');
  }

}
