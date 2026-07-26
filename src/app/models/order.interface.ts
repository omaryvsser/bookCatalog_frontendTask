import { Book } from './book.interface';

export interface OrderItem {
  book: Book;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: number;
  date: string;
  items: OrderItem[];
  total: number;
}
