import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Header } from '../../shared/header/header';
import { Book } from '../../../models';
import { books, deleteBook, openBookDetails, openEditBook } from '../book.store';
import { currentScreen } from '../../../app.state';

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

  // Read directly from the book-store without input
  books = books;

  openAddBookForm() {
    currentScreen.set('book-form');
  }

  openBookDetails(book: Book) {
    openBookDetails(book);
  }

  openEditBook(book: Book) {
    openEditBook(book);
  }

  deleteBookById(id: number | undefined) {
    if (id !== undefined) {
      deleteBook(id);
    }
  }

  openOrders() {
    currentScreen.set('order-list');
  }

}
