import { Component, input, output, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Header } from '../../shared/header/header';
import { Book } from '../../../models';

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
  standalone : true
})
export class BookForm implements OnInit {
  book: Book = {
    title: '',
    isbn: '',
    author: '',
    price: 0,
    availableQuantity: 0
  };

  cancelForm = output<void>();
  cancel() {
    this.cancelForm.emit();
  }

  saveBook = output<Book>();
  save() {
    this.saveBook.emit(this.book);
    this.book = {
      title: '',
      isbn: '',
      author: '',
      price: 0,
      availableQuantity: 0
    };
  }

  bookToEdit = input<Book | null>(null);

  ngOnInit(): void {
      if (this.bookToEdit()) {
        this.book = {...this.bookToEdit()!};
      }
  }
}
