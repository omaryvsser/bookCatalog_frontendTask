import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Header } from '../../shared/header/header';
import { Book } from '../../../models';
import { editingBook, saveBook, cancelEdit } from '../book.store';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book-form',
  imports: [
    Header,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
  standalone: true
})
export class BookForm implements OnInit {

  constructor(private router: Router) {}
  editingBook = editingBook;

  book: Book = {
    title: '',
    isbn: '',
    author: '',
    price: 0,
    availableQuantity: 0
  };

  ngOnInit(): void {
    if (editingBook()) {
      this.book = { ...editingBook()! };
    }
  }

  save() {
    saveBook(this.book);
      this.book = {
        title: '',
        isbn: '',
        author: '',
        price: 0,
        availableQuantity: 0
      };
  }

  cancel() {
    this.router.navigate(['/books']);
  }

}
