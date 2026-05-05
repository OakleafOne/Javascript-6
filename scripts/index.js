const library = [];

function addBook() {
    const title = prompt("Enter book title:");
    const author = prompt("Enter book author:");
    const newBook = {
        title: title,
        author: author,
        isRead: false,
    };

    library.push(newBook);
    alert(`${title} by ${author} is added to the library.`);
}

function listBooks() {
    if (library.length === 0) {
        console.log("No books in the library.");
        alert("Library is empty.");
        return;
    }

    console.log("Books in the library:");
    library.forEach((book, index) => {
        const status = book.isRead ? "Read" : "Not Read";
        console.log(`${index + 1}.${book.title} by ${book.author} - ${status}`);
    })
    alert("Check the console for the list of books.");
}

function markAsRead(title) {
    const book = library.find(b => b.title.toLowerCase() === title.toLowerCase());

    if (book) {
        book.isRead = true;
        alert(`You have marked ${book.title} as read.`);
    }
    else {
        alert(`Book titled "${title}" not found in the library.`);
    }
}

function startApp() {
    let running = true;

    while (running) {
        const choice = prompt (`
        book tracker
        1. Add Book
        2. List Books
        3. Mark Book as Read
        4. Exit
        Enter your choice:`);

        switch (choice) {
            case "1":
                addBook();
                break;
        
            case "2":
                listBooks();
                break;

            case "3":
                const title = prompt ("Enter the title of the book you have read:");
                markAsRead (title);
                break;

            case "4":
                running = false;
                alert ("Goodbye!");
                break;
        
            default:
                alert ("Invalid choice. Try again.");
        }
    }
}