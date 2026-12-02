
// Select the contact form and confirmation message
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

// Handle form submission
function handleFormSubmit(event) {

    // Prevent the browser from reloading the page
    event.preventDefault();

    // Check that the form is valid
    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    // Get the visitor's name
    const visitorName = document.querySelector("#full-name").value.trim();

    // Check that the name contains enough characters
    if (visitorName.length < 2) {
        formMessage.textContent =
            `Please enter a valid full name.`;

        formMessage.hidden = false;
        return;
    }

    // Retrieve the current submission count
    let submissionCount = Number(
        localStorage.getItem("poiseNaijaSubmissionCount")
    );

    // Check whether the saved count is a valid number
    if (!Number.isFinite(submissionCount) || submissionCount < 0) {
        submissionCount = 0;
    }

    // Increase the count after a valid demonstration submission
    submissionCount++;

    // Save the updated count
    localStorage.setItem(
        "poiseNaijaSubmissionCount",
        String(submissionCount)
    );

    // Display a confirmation
    formMessage.textContent = `
    Thank You, ${visitorName}!
        <p>
            Your form has been completed successfully.
            This is a demonstration confirmation;
            your message has not been emailed or delivered.
        </p>
        <p>
            Demonstration submissions on this browser:
            ${submissionCount}
        </p>
    `;

    formMessage.hidden = false;

    // Reset the form after successful validation
    contactForm.reset();

    // Bring the confirmation message into view
    formMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Listen for form submission
contactForm.addEventListener("submit", handleFormSubmit);
