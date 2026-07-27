import { Component } from '@angular/core';
import { Header } from '../../shared/header/header';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { selectedOrder } from '../order.store';
import { currentScreen } from '../../../app.state';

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

  order = selectedOrder;

  goBack() {
    currentScreen.set('order-list');
  }

}
