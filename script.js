//creating event listeners for the buttons
//2 creating variables for getting name,email,contact  and courses
//checking if user has filled all the fields on registration form
//if data is correct then display an alert with the details
//display user information in the console
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const nameInput = document.getElementById("studentName");
  const emailInput = document.getElementById("studentEmail");
  const phoneInput = document.getElementById("studentPhone");
  const courseSelect = document.getElementById("courseSelect");

  // Create alert box and submitted data section dynamically if not present
  let alertBox = document.createElement("div");
  alertBox.id = "alertBox";
  form.prepend(alertBox);

  let submittedData = document.createElement("div");
  submittedData.id = "submittedData";
  submittedData.style.display = "none";
  form.appendChild(submittedData);

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const contact = phoneInput.value.trim();
    const course = courseSelect.value;

    alertBox.innerHTML = ""; // Clear previous alerts
    submittedData.innerHTML = ""; // Clear previous data

    let isValid = true;

    if (!name || !email || !contact || !course) {
      alertBox.innerHTML = `<div class="alert alert-danger">All fields are required</div>`;
      isValid = false;
    } else if (!email.includes("@")) {
      alertBox.innerHTML = `<div class="alert alert-danger">Please enter a valid email address</div>`;
      isValid = false;
    } else if (!/^\d{10}$/.test(contact)) {
      alertBox.innerHTML = `<div class="alert alert-danger">Please enter a valid 10-digit contact number</div>`;
      isValid = false;
    }

    if (isValid) {
      alertBox.innerHTML = `<div class="alert alert-success">Thank you! Your admission form has been submitted successfully.</div>`;

      submittedData.innerHTML = `
        <h5 class="mt-4">Submitted Data:</h5>
        <ul>
          <li><strong>Name:</strong> ${name}</li>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Contact:</strong> ${contact}</li>
          <li><strong>Course:</strong> ${course}</li>
        </ul>
      `;
      submittedData.style.display = "block";

      console.log("Submitted Data:", { name, email, contact, course });
    }
  });
});