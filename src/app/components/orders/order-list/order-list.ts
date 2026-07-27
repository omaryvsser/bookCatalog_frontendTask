import { Component } from '@angular/core';
import { Header } from '../../shared/header/header';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { Order } from '../../../models';
import { orders, openOrderDetails } from '../order.store';
import { Router } from '@angular/router';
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

  constructor(private router: Router) {}
  orders = orders; // Read directly from the order store — no input() needed

  openOrderDetails(order: Order) {
    openOrderDetails(order);
  }

  openNewOrder() {
    this.router.navigate(['/orders/new']);
  }

  goToBooks() {
    this.router.navigate(['/books']);
  }

}
