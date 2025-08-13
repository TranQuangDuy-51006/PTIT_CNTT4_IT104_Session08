"use strict";
class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    getBookById(id) {
        return this.books.find((item) => item.id === id);
    }
    removeBook(id) {
        let index = this.books.findIndex((item) => item.id == id);
        if (index == -1) {
            console.log("Khong co sach trong thu vien");
        }
        else {
            let confirmDelete = confirm(`Ban co muon xoa sach: ${this.books[index]}`);
            if (confirmDelete) {
                this.books.slice(index, 1);
            }
        }
    }
    updateBook(id, updatedBook) {
        let index = this.books.findIndex((item) => item.id == id);
        if (index == -1) {
            console.log("Khong co sach trong thu vien");
        }
        else {
            this.books[index] = updatedBook;
        }
    }
}
