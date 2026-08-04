const form = document.getElementById("registrationForm");

const name = document.getElementById("name");
const email = document.getElementById("email");
const course = document.getElementById("course");
const feedback = document.getElementById("feedback");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const courseError = document.getElementById("courseError");
const feedbackError = document.getElementById("feedbackError");

const successMessage = document.getElementById("successMessage");

const displayData = document.getElementById("displayData");
const sessionUser = document.getElementById("sessionUser");

const deleteBtn = document.getElementById("deleteBtn");


// ----------------------
// Remove Errors Automatically
// ----------------------

name.addEventListener("input", function () {
    if (name.value.trim() !== "") {
        nameError.textContent = "";
    }
});

email.addEventListener("input", function () {
    if (email.value.trim() !== "") {
        emailError.textContent = "";
    }
});

course.addEventListener("change", function () {
    if (course.value !== "") {
        courseError.textContent = "";
    }
});

feedback.addEventListener("input", function () {
    if (feedback.value.trim() !== "") {
        feedbackError.textContent = "";
    }
});


// ----------------------
// Submit Form
// ----------------------

form.addEventListener("submit", function (event) {

    event.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    courseError.textContent = "";
    feedbackError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name Validation

    if (name.value.trim() === "") {
        nameError.textContent = "Student Name is required";
        isValid = false;
    }

    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    }

    else if (!emailPattern.test(email.value)) {
        emailError.textContent = "Enter a valid Email";
        isValid = false;
    }

    // Course Validation

    if (course.value === "") {
        courseError.textContent = "Please select a course";
        isValid = false;
    }

    // Feedback Validation

    if (feedback.value.trim() === "") {
        feedbackError.textContent = "Feedback is required";
        isValid = false;
    }

    // If Valid

    if (isValid) {

        const student = {
            name: name.value,
            email: email.value,
            course: course.value,
            feedback: feedback.value
        };

        // Local Storage

        localStorage.setItem("studentFeedback", JSON.stringify(student));

        // Session Storage

        sessionStorage.setItem("currentUser", name.value);

        successMessage.textContent = "Feedback Submitted Successfully";

        displayFeedback();

        form.reset();
    }

});


// ----------------------
// Display Stored Data
// ----------------------

function displayFeedback() {

    const data = localStorage.getItem("studentFeedback");

    if (data) {

        const student = JSON.parse(data);

        displayData.innerHTML = `
            <h3>Stored Feedback</h3>

            <p><strong>Name:</strong> ${student.name}</p>

            <p><strong>Email:</strong> ${student.email}</p>

            <p><strong>Course:</strong> ${student.course}</p>

            <p><strong>Feedback:</strong> ${student.feedback}</p>
        `;

    }

    else {

        displayData.innerHTML = "<h3>No feedback stored.</h3>";

    }

    const currentUser = sessionStorage.getItem("currentUser");

    if (currentUser) {
        sessionUser.textContent = "Current Session User: " + currentUser;
    }

    else {
        sessionUser.textContent = "";
    }

}


// ----------------------
// Delete Button
// ----------------------

deleteBtn.addEventListener("click", function () {

    localStorage.removeItem("studentFeedback");

    sessionStorage.removeItem("currentUser");

    displayData.innerHTML = "<h3>No feedback stored.</h3>";

    sessionUser.textContent = "";

    successMessage.textContent = "";

});


// ----------------------
// Load Data on Refresh
// ----------------------

displayFeedback();