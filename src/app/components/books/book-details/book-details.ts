import { Component } from '@angular/core';
import { Header } from '../../shared/header/header';
import { MatAnchor } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { selectedBook, openEditBook } from '../book.store';
import { currentScreen } from '../../../app.state';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [
    Header,
    MatAnchor,
    MatCardModule,
    MatButtonModule,
    MatChipsModule
  ],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css'
})
export class BookDetails {

  book = selectedBook;

  backToList() {
    currentScreen.set('book-list');
  }

  editBook() {
    const current = selectedBook();
    if (current) {
      openEditBook(current);
    }
  }

}
