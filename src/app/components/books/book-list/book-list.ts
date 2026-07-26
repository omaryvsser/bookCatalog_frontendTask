import { Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Header } from '../../shared/header/header';
import { Book } from '../../../models';

@Component({
  selector: 'app-book-list',
  imports: [
    Header,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatChipsModule,
    MatCardModule,
    MatTooltipModule
  ],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {

  books = input<Book[]>([]);

  addBook = output<void>();
  openAddBookForm() {
    this.addBook.emit();
  }

  viewBook = output<Book>();
  openBookDetails(book: Book) {
    this.viewBook.emit(book);
  }

  editBook = output<Book>();
  openEditBook(book: Book){
    this.editBook.emit(book);
  }

  deleteBook = output<number>();
  deleteBookById(id: number | undefined) {
    if (id !== undefined) {
      this.deleteBook.emit(id);
    }
  }

  exploreOrders = output<void>();
  openOrders(){
    this.exploreOrders.emit();
  }

}
