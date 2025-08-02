document.getElementById("add-book-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const book = {
    title: document.getElementById("title").value,
    author: document.getElementById("author").value,
    category: document.getElementById("category").value,
    available: document.getElementById("available").value.toLowerCase() === "true"
  };

  fetch(`http://localhost:8888/api/book`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(book)
  })
  .then(res => {
    if (!res.ok) throw new Error("Failed to add book");
    return res.json();
  })
  .then(data => {
    alert(`✅ Book added with ID: ${data.id}`);
    document.getElementById("add-book-form").reset();
  })
  .catch(err => {
    alert("❌ Error: " + err.message);
  });
});
