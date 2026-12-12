// 1. DOM Interaction: Toggle Featured Highlights visibility (keyboard-accessible button)
const toggleHighlightsBtn = document.querySelector("#toggle-highlights-btn");
const highlightsSection = document.querySelector("#highlights-section");

if (toggleHighlightsBtn && highlightsSection) {
  toggleHighlightsBtn.addEventListener("click", () => {
    const isHidden = highlightsSection.classList.toggle("hidden");
    toggleHighlightsBtn.setAttribute("aria-expanded", String(!isHidden));
  });
}

// 2. Form Validation: Inline errors + clear on input (no alert())
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const nameInput = contactForm.querySelector("#name");
  const emailInput = contactForm.querySelector("#email");
  const nameError = contactForm.querySelector("#name-error");
  const emailError = contactForm.querySelector("#email-error");
  const formStatus = contactForm.querySelector("#form-status");

  const clearFieldError = (input, errorEl) => {
    if (errorEl) errorEl.textContent = "";
    if (input) input.removeAttribute("aria-invalid");
  };

  nameInput?.addEventListener("input", () => clearFieldError(nameInput, nameError));
  emailInput?.addEventListener("input", () => clearFieldError(emailInput, emailError));

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let hasError = false;

    if (!nameInput || nameInput.value.trim() === "") {
      if (nameError) nameError.textContent = "Please enter your name.";
      nameInput?.setAttribute("aria-invalid", "true");
      hasError = true;
    }

    const emailVal = emailInput ? emailInput.value.trim() : "";
    if (!emailVal || !emailVal.includes("@")) {
      if (emailError) emailError.textContent = "Please enter a valid email address.";
      emailInput?.setAttribute("aria-invalid", "true");
      hasError = true;
    }

    if (hasError) {
      formStatus && (formStatus.textContent = "Please fix the highlighted fields above.");
      return;
    }

    formStatus && (formStatus.textContent = "Form looks good! Ready to send.");
    contactForm.reset();
  });
}
const loadGithubBtn = document.querySelector("#load-github-btn");
const githubStatus = document.querySelector("#github-status");
const githubCard = document.querySelector("#github-card");

if (loadGithubBtn && githubStatus && githubCard) {
  loadGithubBtn.addEventListener("click", async () => {
    githubStatus.textContent = "Loading GitHub profile...";
    loadGithubBtn.disabled = true;

    try {
      const response = await fetch("https://api.github.com/users/KueisAnti");
      if (!response.ok) {
        throw new Error(`GitHub request failed (${response.status})`);
      }

      const data = await response.json();
      const login = data.login || "KueisAnti";
      const displayName = data.name || login;
      const publicRepos = data.public_repos ?? 0;
      const followers = data.followers ?? 0;

      githubCard.innerHTML = `
        <h3>${displayName} (@${login})</h3>
        <p>Public Repositories: ${publicRepos} | Followers: ${followers}</p>
        <p><a href="${data.html_url}" target="_blank" rel="noopener noreferrer">View GitHub Profile</a></p>
      `;
      githubCard.classList.remove("hidden");
      githubStatus.textContent = "Live GitHub data loaded.";
    } catch (error) {
      githubCard.classList.add("hidden");
      githubStatus.textContent = "Could not load GitHub profile right now. Please try again.";
    } finally {
      loadGithubBtn.disabled = false;
    }
  });
}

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

  function setError(input, errorEl, message) {
    errorEl.textContent = message;
    input.setAttribute("aria-invalid", "true");
  }

  function clearError(input, errorEl) {
    errorEl.textContent = "";
    input.removeAttribute("aria-invalid");
  }

  const fields = [
    [nameInput, nameError],
    [emailInput, emailError],
    [topicInput, topicError],
    [messageInput, messageError],
  ];

  // Clear field errors automatically as the user types/fixes input
  fields.forEach(([input, errorEl]) => {
    input.addEventListener("input", () => {
      clearError(input, errorEl);
      formStatus.textContent = "";
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;
    formStatus.textContent = "";
    apiResult.textContent = "";

    if (!nameInput.value.trim()) {
      setError(nameInput, nameError, "Please enter your full name.");
      isValid = false;
    } else {
      clearError(nameInput, nameError);
    }

    const emailValue = emailInput.value.trim();
    if (!emailValue) {
      setError(emailInput, emailError, "Please enter your email address.");
      isValid = false;
    } else if (!emailValue.includes("@")) {
      setError(emailInput, emailError, "Email must include '@'.");
      isValid = false;
    } else {
      clearError(emailInput, emailError);
    }

    if (!topicInput.value.trim()) {
      setError(topicInput, topicError, "Please enter a topic.");
      isValid = false;
    } else {
      clearError(topicInput, topicError);
    }

    if (!messageInput.value.trim()) {
      setError(messageInput, messageError, "Please enter a message.");
      isValid = false;
    } else {
      clearError(messageInput, messageError);
    }

    if (!isValid) {
      formStatus.textContent = "Please fix the errors above before submitting.";
      return;
    }

    formStatus.textContent = "Validation passed! Fetching public GitHub profile data...";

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
        formStatus.textContent = "Form validated, but external data could not be loaded.";
        apiResult.textContent = `Error: ${error.message}`;
      });
  });
}
