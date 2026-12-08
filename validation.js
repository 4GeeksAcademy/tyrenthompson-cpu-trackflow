const form = document.getElementById("applicationForm");

function showError(id, message) {
  const input = document.getElementById(id);
  const error = document.getElementById(`${id}-error`);

  if (message) {
    input.classList.add(
      "border-red-500",
      "bg-red-50"
    );

    input.classList.remove(
      "border-green-500",
      "bg-green-50"
    );

    error.textContent = message;
    error.classList.remove("hidden");
  } else {
    input.classList.remove(
      "border-red-500",
      "bg-red-50"
    );

    input.classList.add(
      "border-green-500",
      "bg-green-50"
    );

    error.classList.add("hidden");
  }
}

function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email.trim()) {
    return "Email is required.";
  }

  if (!pattern.test(email)) {
    return "Please enter a valid email address.";
  }

  return null;
}

function validatePhone(phone) {
  const pattern = /^[0-9\s()+-]{10,}$/;

  if (!phone.trim()) {
    return "Phone number is required.";
  }

  if (!pattern.test(phone)) {
    return "Please enter a valid phone number.";
  }

  return null;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let valid = true;

  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const message = document.getElementById("message");

  const firstNameError =
    firstName.value.trim() === ""
      ? "First name is required."
      : null;

  const lastNameError =
    lastName.value.trim() === ""
      ? "Last name is required."
      : null;

  const emailError =
    validateEmail(email.value);

  const phoneError =
    validatePhone(phone.value);

  const messageError =
    message.value.trim() === ""
      ? "Message is required."
      : null;

  showError("firstName", firstNameError);
  showError("lastName", lastNameError);
  showError("email", emailError);
  showError("phone", phoneError);
  showError("message", messageError);

  if (
    firstNameError ||
    lastNameError ||
    emailError ||
    phoneError ||
    messageError
  ) {
    valid = false;
  }

  if (valid) {
    document
      .getElementById("successMessage")
      .classList.remove("hidden");

    form.reset();
  }
});