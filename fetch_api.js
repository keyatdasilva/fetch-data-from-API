// Store the API's base URL in a constant
const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// Use fetch() with .then() to get all books and log them to the console
function getBooksWithThen() {
  return fetch(BASE_URL)
    .then((response) => response.json())
    .then((data) => {
      console.log("Books (using .then):", data.books);
    });
}

// Rewrite the same request as an async function using async/await
async function getBooksAsync() {
  const response = await fetch(BASE_URL);
  const data = await response.json();
  console.log("Books (using async/await):", data.books);
}

// Check response.ok and throw an error if the request fails
// Gets one collection (books, authors, members or loans) from the data
async function getCollection(name) {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = await response.json();
  return data[name];
}

// Fetch a single book by its id and log its title and year using a template literal
async function getBookById(id) {
  const books = await getCollection("books");
  const book = books.find((item) => item.id === id);

  if (!book) {
    throw new Error(`Request failed: no book with id ${id}`);
  }

  console.log(`Book ${id}: "${book.title}" was published in ${book.year}`);
}

// Fetch the authors and the members at the same time using Promise.all()
async function getAuthorsAndMembers() {
  const [authors, members] = await Promise.all([
    getCollection("authors"),
    getCollection("members"),
  ]);

  console.log("Authors:", authors);
  console.log("Members:", members);
}

// Wrap your requests in try...catch and log a friendly error message
async function run() {
  try {
    await getBooksWithThen();
    await getBooksAsync();
    await getBookById(4);
    await getAuthorsAndMembers();
    await getBookById(999); // test: this book doesn't exist, so it should fail
  } catch (error) {
    console.log("Sorry, something went wrong while getting the data.");
    console.log("Details:", error.message);
  }
}

run();
