class Book {
  id: number;
  title: string;
  author: string;
  year: number;
  constructor(id: number, title: string, author: string, year: number) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.year = year;
  }
}

class Library<T extends { id: number; name: string }> {
  books: T[] = [];
  addBook(book: T): void {
    this.books.push(book);
  }
  getBookById(id: number): T | undefined {
    return this.books.find((item) => item.id === id);
  }
  removeBook(id: number): void {
    let index = this.books.findIndex((item) => item.id == id);
    if (index == -1) {
      console.log("Khong co sach trong thu vien");
    } else {
      let confirmDelete = confirm(`Ban co muon xoa sach: ${this.books[index]}`);
      if (confirmDelete) {
        this.books.slice(index, 1);
      }
    }
  }
  updateBook(id: number, updatedBook: T): void {
    let index = this.books.findIndex((item) => item.id == id);
    if (index == -1) {
      console.log("Khong co sach trong thu vien");
    } else {
      this.books[index] = updatedBook;
    }
  }
}
