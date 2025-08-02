function updateBook() {
  const bookId = document.getElementById("id").value;

  const book = {
    id: bookId,
    title: document.getElementById("title").value,
    author: document.getElementById("author").value,
    category: document.getElementById("category").value,
    available: document.getElementById("available").value.toLowerCase() === "true"
  };

  fetch("http://localhost:8888/api/book/${bookId}", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(book)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error("Failed to update book.");
    }
    return response.json();
  })
  .then(data => {
    alert("✅ Book updated successfully!");
  })
  .catch(error => {
    alert("❌ Error: " + error.message);
  });
}
