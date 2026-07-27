import { Component } from '@angular/core';
import { Header } from '../../shared/header/header';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { selectedOrder } from '../order.store';
import { Router } from '@angular/router';
@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [
    Header,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css'
})
export class OrderDetails {

  constructor(private router: Router) {}
  order = selectedOrder;

  goBack() {
    this.router.navigate(['/orders']);
  }

}
