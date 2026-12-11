const form = document.getElementById("applicationForm");

const successMessage =
    document.getElementById("successMessage");

function showError(id, message) {
    document.getElementById(`${id}-error`).textContent =
        message;
}

function clearError(id) {
    document.getElementById(`${id}-error`).textContent = "";
}

function validateName() {
    const value =
        document.getElementById("fullName").value.trim();

    if (value.length < 3) {
        showError(
            "fullName",
            "Full name must contain at least 3 characters."
        );
        return false;
    }

    clearError("fullName");
    return true;
}

function validateEmail() {
    const value =
        document.getElementById("email").value.trim();

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(value)) {
        showError(
            "email",
            "Enter a valid email address."
        );
        return false;
    }

    clearError("email");
    return true;
}

function validatePhone() {
    const value =
        document.getElementById("phone").value.trim();

    const pattern =
        /^[0-9+\-\s()]{7,20}$/;

    if (!pattern.test(value)) {
        showError(
            "phone",
            "Enter a valid phone number."
        );
        return false;
    }

    clearError("phone");
    return true;
}

function validateExperience() {
    const value =
        Number(document.getElementById("experience").value);

    if (value < 0 || value > 50) {

        showError(
            "experience",
            "Experience must be between 0 and 50 years."
        );

        return false;
    }

    clearError("experience");
    return true;
}

function validateMotivation() {
    const value =
        document.getElementById("motivation").value.trim();

    if (value.length < 50) {
        showError(
            "motivation",
            "Please write at least 50 characters."
        );

        return false;
    }

    clearError("motivation");
    return true;
}

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const isValid =
        validateName() &&
        validateEmail() &&
        validatePhone() &&
        validateExperience() &&
        validateMotivation();

    if (!isValid) return;

    successMessage.classList.remove("hidden");

    form.reset();
});