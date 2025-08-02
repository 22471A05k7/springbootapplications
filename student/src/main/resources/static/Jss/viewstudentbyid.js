function findStudent() {
  const id = document.getElementById("search-id").value;
  const resultDiv = document.getElementById("result");

  if (!id) {
    resultDiv.innerHTML = "❌ Please enter a student ID.";
    return;
  }

  fetch(`http://localhost:8085/api/student/${id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Student not found");
      }
      return response.json();
    })
    .then(student => {
      resultDiv.innerHTML = `
        <strong>Name:</strong> ${student.name}<br>
        <strong>Roll Number:</strong> ${student.rollNumber}<br>
        <strong>Department:</strong> ${student.department}<br>
        <strong>Email:</strong> ${student.email}<br>
        <strong>Active:</strong> ${student.active ? "Yes" : "No"}
      `;
    })
    .catch(error => {
      resultDiv.innerHTML = `❌ ${error.message}`;
    });
}
