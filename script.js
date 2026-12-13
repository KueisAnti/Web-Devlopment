// 1. Home page: Toggle Featured Highlights section
const toggleHighlightsBtn = document.querySelector("#toggle-highlights-btn");
const featuredHighlights = document.querySelector("#featured-highlights");

if (toggleHighlightsBtn && featuredHighlights) {
  toggleHighlightsBtn.addEventListener("click", () => {
    const isHidden = featuredHighlights.classList.toggle("hidden");
    toggleHighlightsBtn.setAttribute("aria-expanded", String(!isHidden));
  });
}

// 2. GitHub Activity Snapshot button handler
const loadGithubBtn = document.querySelector("#load-github-btn");
const githubStatus = document.querySelector("#github-status");
const githubCard = document.querySelector("#github-card");

if (loadGithubBtn && githubStatus && githubCard) {
  loadGithubBtn.addEventListener("click", () => {
    githubStatus.textContent = "Loading GitHub profile...";
    githubCard.classList.add("hidden");

    fetch("https://api.github.com/users/KueisAnti")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        githubStatus.textContent = "GitHub profile loaded.";
        githubCard.classList.remove("hidden");
        githubCard.innerHTML = `
          <p><strong>User:</strong> ${data.login}</p>
          <p><strong>Public Repos:</strong> ${data.public_repos}</p>
          <p><strong>Followers:</strong> ${data.followers}</p>
        `;
      })
      .catch((error) => {
        githubStatus.textContent = `Could not load profile: ${error.message}`;
      });
  });
}

// 3. Contact form validation + API fetch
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

  // Clear field errors automatically as the user types/corrects input
  fields.forEach(([input, errorEl]) => {
    if (!input || !errorEl) return;
    input.addEventListener("input", () => {
      errorEl.textContent = "";
      input.removeAttribute("aria-invalid");
      if (formStatus) {
        formStatus.textContent = "";
      }
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;
    if (formStatus) formStatus.textContent = "";
    if (apiResult) apiResult.textContent = "";

    if (!nameInput || !nameInput.value.trim()) {
      if (nameError) nameError.textContent = "Please enter your full name.";
      if (nameInput) nameInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    const emailValue = emailInput ? emailInput.value.trim() : "";
    if (!emailValue) {
      if (emailError) emailError.textContent = "Please enter your email address.";
      if (emailInput) emailInput.setAttribute("aria-invalid", "true");
      isValid = false;
    } else if (!emailValue.includes("@")) {
      if (emailError) emailError.textContent = "Email must include '@'.";
      if (emailInput) emailInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (!topicInput || !topicInput.value.trim()) {
      if (topicError) topicError.textContent = "Please enter a topic.";
      if (topicInput) topicInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (!messageInput || !messageInput.value.trim()) {
      if (messageError) messageError.textContent = "Please enter a message.";
      if (messageInput) messageInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (!isValid) {
      if (formStatus) {
        formStatus.textContent = "Please fix the highlighted fields above.";
      }
      return;
    }

    if (formStatus) {
      formStatus.textContent = "Submitting and fetching public profile data...";
    }

    fetch("https://api.github.com/users/KueisAnti")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (formStatus) {
          formStatus.textContent = "Form submitted successfully.";
        }
        if (apiResult) {
          apiResult.textContent = `GitHub User: ${data.login} | Public Repos: ${data.public_repos}`;
        }
      })
      .catch((error) => {
        if (formStatus) {
          formStatus.textContent = "Form validated, but API data could not be loaded.";
        }
        if (apiResult) {
          apiResult.textContent = `Error: ${error.message}`;
        }
      });
  });
}
const toggleHighlightsBtn = document.querySelector("#toggle-highlights-btn");
const highlightsSection =
  document.querySelector("#highlights-section") ||
  document.querySelector("#featured-highlights");

if (toggleHighlightsBtn && highlightsSection) {
  toggleHighlightsBtn.addEventListener("click", () => {
    const isHidden = highlightsSection.classList.toggle("hidden");
    toggleHighlightsBtn.setAttribute("aria-expanded", String(!isHidden));
  });
}
