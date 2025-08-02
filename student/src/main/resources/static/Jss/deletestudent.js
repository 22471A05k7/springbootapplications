function deleteStudent() {
  const studentId = document.getElementById("delete-id").value;

  if (!studentId) {
    alert("Please enter a student ID.");
    return;
  }

  fetch(`http://localhost:8085/api/student/${studentId}`, {
    method: "DELETE"
  })
  .then(response => {
    if (response.ok) {
      document.getElementById("response").innerText = "✅ Student deleted successfully.";
    } else {
      throw new Error("Failed to delete student.");
    }
  })
  .catch(error => {
    document.getElementById("response").innerText = "❌ Error: " + error.message;
  });
}
