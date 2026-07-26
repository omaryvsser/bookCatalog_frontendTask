import { Component, input, output } from '@angular/core';
import { Header } from '../../shared/header/header';
import { MatAnchor } from "@angular/material/button";
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { Book } from '../../../models';


@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [Header,
     MatAnchor,
     MatCardModule,
     MatButtonModule,
     MatChipsModule],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css'
})
export class BookDetails {

  book = input<Book | null>(null);
  back = output<void>();
  edit = output<Book>();

  backToList() {
    this.back.emit();
  }

  editBook(){
    const currentBook = this.book();
    if (currentBook) {
      this.edit.emit(currentBook);
    }
  }
}
