// LETTERS TO THE EDITOR
// Handles form submissions without leaving the newspaper.

document.addEventListener("DOMContentLoaded", function () {

    // Identify our form and feedback elements.
    const form = document.getElementById("letters-form");
    const success = document.getElementById("letters-success");
    const error = document.getElementById("letters-error");
    const writeAnother = document.getElementById("write-another-letter");

    // Allow this script to be reused on pages without a form.
    if (!form || !success || !error || !writeAnother) return;

    const submitButton = form.querySelector('button[type="submit"]');

    // Handle the reader's submission.
    form.addEventListener("submit", async function (event) {

        // Prevent the browser from leaving our newspaper.
        event.preventDefault();

        // Clear previous errors and prevent duplicate submissions.
        error.hidden = true;
        submitButton.disabled = true;
        submitButton.textContent = "Sending Your Letter...";

        try {

            // Send the form data to Formspree.
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    "Accept": "application/json"
                }
            });

            // Display our custom confirmation after success.
            if (response.ok) {

                form.reset();
                form.hidden = true;
                success.hidden = false;

                success.setAttribute("tabindex", "-1");
                success.focus();

            } else {

                // Keep the reader's letter if submission fails.
                error.textContent =
                    "Your letter could not be delivered. Please try again.";
                error.hidden = false;

            }

        } catch (err) {

            // Handle network or connection problems.
            error.textContent =
                "Your letter attempted to ford the river. It did not make it. Please check your connection and try again.";
            error.hidden = false;

        } finally {

            // Restore the submit button.
            submitButton.disabled = false;
            submitButton.textContent = "Send to the Editor";

        }

    });

    // Allow the reader to write another letter.
    writeAnother.addEventListener("click", function () {

        success.hidden = true;
        error.hidden = true;
        form.hidden = false;

        document.getElementById("reader-name").focus();

    });

});


// REFLECTION - GENERATE POPULATION PICTOGRAMS
// Each figure represents 10,000 hypothetical residents.

document.querySelectorAll(".population-people").forEach(container => {

    const count = Number(container.dataset.people);

    const person = `
        <svg class="population-person"
             viewBox="0 0 20 34"
             fill="currentColor"
             aria-hidden="true">

            <circle cx="10" cy="4" r="4"/>

            <rect x="5" y="9" width="10" height="14" rx="2"/>

            <rect x="1" y="10" width="3" height="13" rx="1.5"/>
            <rect x="16" y="10" width="3" height="13" rx="1.5"/>

            <rect x="5" y="21" width="4" height="13" rx="1"/>
            <rect x="11" y="21" width="4" height="13" rx="1"/>

        </svg>
    `;

    container.innerHTML = person.repeat(count);

});
