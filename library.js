class Book {
    constructor(title, author, year) {
        this.title     = title;
        this.author    = author;
        this.year      = year;
        this.available = true;  // all books start as available
    }
}
class Library {
    constructor() {
        this.books = [];  
    }
    addBook(title, author, year) {
        let newBook = new Book(title, author, year);
        this.books.push(newBook);
        console.log(title + " has been added to the library.");
    }
    // Find a book by title and mark it unavailable
    borrowBook(title) {
        let foundBook = null
        for(let book of this.books){
            if(book.title === title){
                foundBook = book;
            }
        }
        if(foundBook === null){
            console.log(title + " was not found")
        } else if(foundBook.available === false){
            console.log(title + " is already borrowed")
        } else {
            foundBook.available = false;
            console.log("You borrowed " + title)
        }
    }
    // Mark a book as available again
    returnBook(title) {
        let foundBook = null
        for(let book of this.books){
            if(book.title === title){
                foundBook = book;
            }
        }
        if(foundBook === null){
            console.log(title + " was not found")
        }
        else{
            foundBook.available = true
            console.log(title + " has been returned")
        }
    }
    // Print all books that are currently available
    listAvailable() {
        let availabeBooks = [];
        for(let book of this.books){
            if(book.available === true){
                availabeBooks.push(book);
            }
        }

        if(availabeBooks.length === 0){
            console.log("No books available")
        }
        else{
            console.log("Available Books : ")
            for(let book of availabeBooks){
                console.log("- " + book.title + " by " + book.author)
            }
        }
    }
}

let myLibrary = new Library()

//Adding some books
myLibrary.addBook("Gifted Hands", "Ben Carson", "1988")
myLibrary.addBook("Things fall apart", "Chinua Achebe", "1958")
myLibrary.addBook("Half of a Yellow Sun", "Chimamanda Adichie", "2006")

//See all available books
myLibrary.listAvailable()

//borrow a book
myLibrary.borrowBook("Gifted Hands")

//try to borrow it again (should say already borrowed)
myLibrary.borrowBook("Gifted Hands")

//list the available books now (should be 2)
myLibrary.listAvailable()

//return the book
myLibrary.returnBook("Gifted Hands")

//the list should be back to three
myLibrary.listAvailable()