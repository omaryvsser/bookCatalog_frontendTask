export interface Book {
  id?: number;
  title: string;
  isbn: string;
  author: string;
  price: number;
  availableQuantity: number;
  orderQuantity?: number;
}
