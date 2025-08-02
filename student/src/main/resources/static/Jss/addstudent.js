document.getElementById("add-student-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const student = {
    name: document.getElementById("name").value,
    rollNumber: document.getElementById("rollNumber").value,
    department: document.getElementById("department").value,
    email: document.getElementById("email").value,
    active: document.getElementById("active").value.toLowerCase() === "true"
  };

  fetch("http://localhost:8085/api/student", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  })
  .then(res => {
    if (!res.ok) throw new Error("Failed to add student");
    return res.json();
  })
  .then(data => {
    alert(`✅ Student added with ID: ${data.id}`);
    document.getElementById("add-student-form").reset();
  })
  .catch(err => {
    alert("❌ Error: " + err.message);
  });
});
