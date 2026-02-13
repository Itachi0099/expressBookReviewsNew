const axios = require("axios");

const baseUrl = "http://localhost:5001";

// Task 10: Get all books using Async/Await
async function getAllBooks() {
    try {
        const response = await axios.get(`${baseUrl}/`);
        console.log("--- All Books ---");
        console.log(JSON.stringify(response.data, null, 4));
    } catch (error) {
        console.error("Error fetching all books:", error.message);
    }
}

// Task 11: Get book details by ISBN using Promises
function getBookByISBN(isbn) {
    axios
        .get(`${baseUrl}/isbn/${isbn}`)
        .then((response) => {
            console.log(`\n--- Book with ISBN ${isbn} ---`);
            console.log(JSON.stringify(response.data, null, 4));
        })
        .catch((error) => {
            console.error(`Error fetching book with ISBN ${isbn}:`, error.message);
        });
}

// Task 12: Get book details by Author using Async/Await
async function getBooksByAuthor(author) {
    try {
        const response = await axios.get(`${baseUrl}/author/${author}`);
        console.log(`\n--- Books by Author ${author} ---`);
        console.log(JSON.stringify(response.data, null, 4));
    } catch (error) {
        console.error(`Error fetching books by author ${author}:`, error.message);
    }
}

// Task 13: Get book details by Title using Promises
function getBooksByTitle(title) {
    axios
        .get(`${baseUrl}/title/${title}`)
        .then((response) => {
            console.log(`\n--- Books by Title ${title} ---`);
            console.log(JSON.stringify(response.data, null, 4));
        })
        .catch((error) => {
            console.error(`Error fetching books by title ${title}:`, error.message);
        });
}

// Execution
(async () => {
    await getAllBooks();
    getBookByISBN(1);
    await getBooksByAuthor("Chinua Achebe");
    getBooksByTitle("The Divine Comedy");
})();
