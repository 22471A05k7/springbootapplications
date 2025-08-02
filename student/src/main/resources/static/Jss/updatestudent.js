function updateStudent() {
  const studentId = document.getElementById("id").value;

  const student = {
    id: studentId,
    name: document.getElementById("name").value,
    rollNumber: document.getElementById("rollNumber").value,
    department: document.getElementById("department").value,
    email: document.getElementById("email").value,
    active: document.getElementById("active").value.toLowerCase() === "true"
  };

  fetch(`http://localhost:8085/api/student/${studentId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error("Failed to update student.");
    }
    return response.json();
  })
  .then(data => {
    alert("✅ Student updated successfully!");
  })
  .catch(error => {
    alert("❌ Error: " + error.message);
  });
}
