import { Component } from '@angular/core';
import { Header } from '../../shared/header/header';
import { MatAnchor } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { selectedBook, openEditBook } from '../book.store';
import { Router } from '@angular/router';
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

  constructor(private router: Router) {}
  book = selectedBook;

  backToList() {
    this.router.navigate(['/books']);
  }

  editBook() {
    const current = selectedBook();
    if (current) {
      openEditBook(current);
    }
  }

}
