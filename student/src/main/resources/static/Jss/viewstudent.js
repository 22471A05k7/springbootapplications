window.onload = function () {
  const list = document.getElementById("student-list");

  fetch("http://localhost:8085/api/student")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }
      return response.json();
    })
    .then(data => {
      list.innerHTML = "";

      if (data.length === 0) {
        list.innerHTML = "<li>No students found.</li>";
        return;
      }

      data.forEach(student => {
        const li = document.createElement("li");
        li.innerHTML = `
          <strong>Name:</strong> ${student.name} <br>
          <strong>Roll Number:</strong> ${student.rollNumber} <br>
          <strong>Department:</strong> ${student.department} <br>
          <strong>Email:</strong> ${student.email} <br>
          <strong>Active:</strong> ${student.active ? "Yes" : "No"}
        `;
        list.appendChild(li);
      });
    })
    .catch(error => {
      list.innerHTML = `<li style="color:red;">❌ ${error.message}</li>`;
    });
};
