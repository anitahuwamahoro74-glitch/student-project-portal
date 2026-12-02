// Welcome Message
alert("Welcome to the Student Project Showcase!");

// Display message in the webpage
document.addEventListener("DOMContentLoaded", function() {
    console.log("Student Project Showcase website is ready!");
});
// Welcome Message Function

function showWelcome() {
    document.getElementById("welcome-message").innerHTML =
        "Welcome to the Student Project Showcase! We are happy to have you here.";
}
// Student Project Array

var projectNames = [
    "E-Commerce Website",
    "Student Management System",
    "Online Library System",
    "Hospital Management System",
    "School Website",
    "Online Food Ordering System"
];

// Display All Projects

function showProjects() {
    document.getElementById("project-list").innerHTML =
        projectNames.join("<br>");
}

// Search Projects

function searchProjects() {

    var keyword = document.getElementById("project-search")
        .value.toLowerCase();

    var results = projectNames.filter(function(project) {
        return project.toLowerCase().includes(keyword);
    });

    if (results.length > 0) {
        document.getElementById("project-list").innerHTML =
            results.join("<br>");
    } else {
        document.getElementById("project-list").innerHTML =
            "No matching projects found.";
    }
}

// Display projects when the page loads

document.addEventListener("DOMContentLoaded", function() {
    if (document.getElementById("project-list")) {
        showProjects();
    }
});
// Contact Form Validation

var enquiryForm = document.getElementById("enquiry-form");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        var name = document.getElementById("full-name").value.trim();
        var email = document.getElementById("email").value.trim();
        var subject = document.getElementById("subject").value.trim();
        var message = document.getElementById("message").value.trim();

        var feedback = document.getElementById("form-feedback");

        if (name === "" || email === "" || subject === "" || message === "") {

            feedback.innerHTML = "Please complete all required fields.";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {

            feedback.innerHTML = "Please enter a valid email address.";
            return;
        }

        feedback.innerHTML =
            "Thank you, " + name +
            ". Your demonstration enquiry has been recorded on this page only.";

        enquiryForm.reset();

    });

}
