import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  image: string;
  issued: boolean;
  deadline?: string;
  description: string;
  year: number;
}

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './books.component.html',
  styleUrl: './books.component.css'
})
export class BooksComponent implements OnInit {
  books: Book[] = [];

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.books = [
      {
        id: 1,
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        isbn: '978-0-7432-7356-5',
        image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=450&fit=crop',
        issued: false,
        description: 'A classic novel of the Jazz Age',
        year: 1925
      },
      {
        id: 2,
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        isbn: '978-0-06-112008-4',
        image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=300&h=450&fit=crop',
        issued: true,
        deadline: this.getDeadlineDate(),
        description: 'A gripping tale of racial injustice',
        year: 1960
      },
      {
        id: 3,
        title: '1984',
        author: 'George Orwell',
        isbn: '978-0-451-52493-2',
        image: 'https://images.unsplash.com/photo-1504995617105-cdbd57b0270b?w=300&h=450&fit=crop',
        issued: false,
        description: 'A dystopian novel of totalitarianism',
        year: 1949
      },
      {
        id: 4,
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        isbn: '978-0-14-143951-8',
        image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=450&fit=crop',
        issued: false,
        description: 'A romantic novel of manners',
        year: 1813
      },
      {
        id: 5,
        title: 'The Catcher in the Rye',
        author: 'J.D. Salinger',
        isbn: '978-0-316-76948-0',
        image: 'https://images.unsplash.com/photo-1500495046553-9020226eaee8?w=300&h=450&fit=crop',
        issued: true,
        deadline: this.getDeadlineDate(),
        description: 'A coming-of-age novel',
        year: 1951
      },
      {
        id: 6,
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        isbn: '978-0-547-92833-4',
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=450&fit=crop',
        issued: false,
        description: 'A fantasy adventure tale',
        year: 1937
      },
      {
        id: 7,
        title: 'Dune',
        author: 'Frank Herbert',
        isbn: '978-0-441-17271-9',
        image: 'https://images.unsplash.com/photo-1470959375944-6f6e7ad37011?w=300&h=450&fit=crop',
        issued: false,
        description: 'An epic science fiction novel',
        year: 1965
      },
      {
        id: 8,
        title: 'The Lord of the Rings',
        author: 'J.R.R. Tolkien',
        isbn: '978-0-544-00159-4',
        image: 'https://images.unsplash.com/photo-1511105606188-bfd76e9ade7e?w=300&h=450&fit=crop',
        issued: true,
        deadline: this.getDeadlineDate(),
        description: 'An epic fantasy trilogy',
        year: 1954
      }
    ];
  }

  getDeadlineDate(): string {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toLocaleDateString();
  }

  issueBook(book: Book) {
    if (!book.issued) {
      book.issued = true;
      book.deadline = this.getDeadlineDate();
      alert(`Book "${book.title}" has been issued successfully!\nDeadline: ${book.deadline}`);
    }
  }

  returnBook(book: Book) {
    if (book.issued) {
      book.issued = false;
      book.deadline = undefined;
      alert(`Book "${book.title}" has been returned successfully!`);
    }
  }

  getDaysRemaining(deadline: string): number {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
