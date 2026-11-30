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
