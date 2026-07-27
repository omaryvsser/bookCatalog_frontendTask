import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Header } from '../../shared/header/header';
import { Book } from '../../../models';
import { books, deleteBook} from '../book.store';
import { Router } from '@angular/router';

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

  constructor(private router: Router) {}

  // Read directly from the book-store without input
  books = books;

  openAddBookForm() {
    this.router.navigate(['/books/new']);
  }

  openBookDetails(book: Book) {
    this.router.navigate(['/books', book.id]);
  }

  openEditBook(book: Book) {
    this.router.navigate(['/books/edit', book.id]);
  }

  deleteBookById(id: number | undefined) {
    if (id !== undefined) {
      deleteBook(id);
    }
  }

  openOrders() {
    this.router.navigate(['/orders']);
  }

}
