
// Display a welcome message when the website loads
document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to Alexa's Portfolio!");
});

// Contact form validation
const contactForm = document.querySelector(".contact-form form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Thank you! Your message has been submitted successfully.");

        contactForm.reset();
    });
}
