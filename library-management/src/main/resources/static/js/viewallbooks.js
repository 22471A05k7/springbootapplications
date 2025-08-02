window.onload = function () {
  const list = document.getElementById("book-list");

  fetch("http://localhost:8888/api/book")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch books");
      }
      return response.json();
    })
    .then(data => {
      list.innerHTML = "";

      if (data.length === 0) {
        list.innerHTML = "<li>No books found.</li>";
        return;
      }

      data.forEach(book => {
        const li = document.createElement("li");
        li.innerHTML = `
          <strong>Title:</strong> ${book.title} <br>
          <strong>Author:</strong> ${book.author} <br>
          <strong>Category:</strong> ${book.category} <br>
          <strong>Available:</strong> ${book.available ? "Yes" : "No"}
        `;
        list.appendChild(li);
      });
    })
    .catch(error => {
      list.innerHTML = `<li style="color:red;">❌ ${error.message}</li>`;
    });
};
