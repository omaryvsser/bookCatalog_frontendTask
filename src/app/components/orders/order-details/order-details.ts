import { Component, input, output } from '@angular/core';
import { Header } from '../../shared/header/header';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Order } from '../../../models';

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

  order = input<Order | null>(null);

  back = output<void>();

  goBack() {
    this.back.emit();
  }

}
