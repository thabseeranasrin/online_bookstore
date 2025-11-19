"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Book class
class Book {
    title;
    author;
    price;
    quantityAvailable;
    constructor(title, author, price, quantityAvailable) {
        this.title = title;
        this.author = author;
        this.price = price;
        this.quantityAvailable = quantityAvailable;
    }
}
// Using BookData type for input
const bookInfo1 = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    publicationYear: 1925
};
const bookInfo2 = {
    title: "Clean Code",
    author: "Robert C. Martin"
};
// Creating Book objects using Book class
const books = [
    new Book(bookInfo1.title, bookInfo1.author, 499, 10),
    new Book(bookInfo2.title, bookInfo2.author, 799, 5),
    new Book("Atomic Habits", "James Clear", 699, 15),
];
// Display array of books
console.log("Bookstore Inventory:");
console.log(books);
//# sourceMappingURL=index.js.map