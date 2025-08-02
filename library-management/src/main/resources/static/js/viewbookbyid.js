const apiUrl = "http://localhost:8085/api/book";  // Update port if needed

async function findBook() {
  const id = document.getElementById("search-id").value;
  const result = document.getElementById("result");

  if (!id) {
    result.textContent = "Please enter a valid ID.";
    return;
  }

  try {
    const res = await fetch(`${apiUrl}/${id}`);

    if (!res.ok) {
      result.textContent = "Book Not Found.";
      return;
    }

    const book = await res.json();
    result.textContent = `📘 ID: ${book.id} | Title: ${book.title} | Author: ${book.author}`;
  } catch (err) {
    result.textContent = "Error fetching book.";
    console.error(err);
  }
}
