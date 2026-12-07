document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const statusMessage = document.getElementById("myP");

  if (!contactForm) return;

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const submitButton = contactForm.querySelector(
      'button[type="submit"]'
    );

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    statusMessage.textContent = "Sending your message...";

    try {
      const response = await fetch(
        "http://localhost:5000/api/messages",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            message
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send your message.");
      }

      statusMessage.textContent =
        "Thank you! Your message has been sent successfully.";

      contactForm.reset();

    } catch (error) {
      console.error("Contact form error:", error);

      statusMessage.textContent =
        error.message || "Something went wrong. Please try again.";

    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send Message via Email";
    }
  });
});