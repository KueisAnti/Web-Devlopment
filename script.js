const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const nameInput = document.querySelector("#full-name");
  const emailInput = document.querySelector("#email");
  const topicInput = document.querySelector("#topic");
  const messageInput = document.querySelector("#message");

  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const topicError = document.querySelector("#topic-error");
  const messageError = document.querySelector("#message-error");
  const formStatus = document.querySelector("#form-status");
  const apiResult = document.querySelector("#api-result");

  const fields = [
    [nameInput, nameError],
    [emailInput, emailError],
    [topicInput, topicError],
    [messageInput, messageError],
  ];

  // Clear error message automatically when the user starts typing/correcting a field
  fields.forEach(([input, errorEl]) => {
    input.addEventListener("input", () => {
      errorEl.textContent = "";
      input.removeAttribute("aria-invalid");
      formStatus.textContent = "";
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;
    formStatus.textContent = "";
    apiResult.textContent = "";

    if (!nameInput.value.trim()) {
      nameError.textContent = "Please enter your full name.";
      nameInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    const emailValue = emailInput.value.trim();
    if (!emailValue) {
      emailError.textContent = "Please enter your email address.";
      emailInput.setAttribute("aria-invalid", "true");
      isValid = false;
    } else if (!emailValue.includes("@")) {
      emailError.textContent = "Email must include '@'.";
      emailInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (!topicInput.value.trim()) {
      topicError.textContent = "Please enter a topic.";
      topicInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (!messageInput.value.trim()) {
      messageError.textContent = "Please enter a message.";
      messageInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (!isValid) {
      formStatus.textContent = "Please fix the highlighted fields above.";
      return;
    }

    formStatus.textContent = "Submitting and fetching public profile data...";

    fetch("https://api.github.com/users/KueisAnti")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        formStatus.textContent = "Form submitted successfully.";
        apiResult.textContent = `GitHub User: ${data.login} | Public Repos: ${data.public_repos}`;
      })
      .catch((error) => {
        formStatus.textContent = "Form validated, but API data could not be loaded.";
        apiResult.textContent = `Error: ${error.message}`;
      });
  });
}

const toggleHighlightsBtn = document.querySelector("#toggle-highlights-btn");
const featuredHighlights = document.querySelector("#featured-highlights");

if (toggleHighlightsBtn && featuredHighlights) {
  toggleHighlightsBtn.addEventListener("click", () => {
    featuredHighlights.classList.toggle("hidden");
  });
}
