function deleteBook() {
  const bookId = document.getElementById("delete-id").value;

  if (!bookId) {
    alert("Please enter a book ID.");
    return;
  }

  fetch(`http://localhost:8888/api/book/${bookId}`, {
    method: "DELETE"
  })
  .then(response => {
    if (response.ok) {
      document.getElementById("response").innerText = "✅ Book deleted successfully.";
    } else {
      throw new Error("Failed to delete book.");
    }
  })
  .catch(error => {
    document.getElementById("response").innerText = "❌ Error: " + error.message;
  });
}
