//  basic book data
type BookData = {
  title: string;
  author: string;
  publicationYear?: number; 
};

// Book class
class Book {
  title: string;
  author: string;
  price: number;
  quantityAvailable: number;

  constructor(title: string, author: string, price: number, quantityAvailable: number) {
    this.title = title;
    this.author = author;
    this.price = price;
    this.quantityAvailable = quantityAvailable;
  }
}

// Using BookData type for input
const bookInfo1: BookData = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publicationYear: 1925
};

const bookInfo2: BookData = {
  title: "Clean Code",
  author: "Robert C. Martin"
 
};

// Creating Book objects using Book class
const books: Book[] = [
  new Book(bookInfo1.title, bookInfo1.author, 499, 10),
  new Book(bookInfo2.title, bookInfo2.author, 799, 5),
  new Book("Atomic Habits", "James Clear", 699, 15),
];

// Display array of books
console.log("Bookstore Inventory:");
console.log(books);
