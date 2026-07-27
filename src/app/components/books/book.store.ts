import { signal } from '@angular/core';
import { Book } from '../../models';
import { currentScreen } from '../../app.state';

// ── State ─────────────────────────────────────────────────────────────────────

export const books = signal<Book[]>([
  {
    id: 1,
    title: 'Angular',
    isbn: '9780132350884',
    author: 'Omar Yasser',
    price: 550,
    availableQuantity: 15,
    orderQuantity: 1
  },
  {
    id: 2,
    title: 'Java',
    isbn: '9781617293313',
    author: 'Yousef Ashraf',
    price: 650,
    availableQuantity: 4,
    orderQuantity: 1
  },
  {
    id: 3,
    title: 'Spring Boot',
    isbn: '9781617298691',
    author: 'Saad Salah',
    price: 720,
    availableQuantity: 0,
    orderQuantity: 1
  }
]);

export const selectedBook = signal<Book | null>(null);
export const editingBook = signal<Book | null>(null);

// ── Business Functions ────────────────────────────────────────────────────────

export function saveBook(book: Book): void {
  if (editingBook()) {
    books.update(oldBooks =>
      oldBooks.map(oldBook =>
        oldBook.id === editingBook()!.id //replace , ! to be nullable
          ? { ...book, id: editingBook()!.id }
          : oldBook
      )
    );
  } else {
    books.update(oldBooks => [
      ...oldBooks,
      { ...book, id: oldBooks.length + 1 }
    ]);
  }

  editingBook.set(null);
  currentScreen.set('book-list');
}

export function openBookDetails(book: Book): void {
  console.log("navigate to book/new")
  selectedBook.set(book);
  currentScreen.set('book-details');
}

export function openEditBook(book: Book): void {
  editingBook.set(book);
  currentScreen.set('book-form');
}

export function deleteBook(id: number): void {
  books.update(oldBooks => oldBooks.filter(book => book.id !== id));
}

export function cancelEdit(): void {
  editingBook.set(null);
  currentScreen.set('book-list');
}
