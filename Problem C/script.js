/**
 * ==============================
 * STORED HARD-CODED USER ACCOUNTS
 * (For demo login, no backend)
 * ==============================
 */
const validUsers = {
  "test@example.com": "Test@1234",
  "user@example.com": "User@2025",
  "admin@example.com": "AdMin@8386",
  "guest@example.com": "GuesT@1020"
};

/* Form + UI elements */
const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");

const welcomeSection = document.getElementById("welcome");
const userEmailSpan = document.getElementById("user-email");
const logoutBtn = document.getElementById("logout-btn");


/**
 * Clears previous validation errors
 */
function clearErrors() {
  emailError.textContent = "";
  passwordError.textContent = "";

  emailInput.classList.remove("input-error");
  passwordInput.classList.remove("input-error");
}


/**
 * Checks if a password meets the requirements.
 * Returns a list of error messages (if any).
 */
function validatePasswordRules(password) {
  const errors = [];

  if (password.length < 8 || password.length > 16)
    errors.push("Password must be 8–16 characters long.");

  if (!/[A-Z]/.test(password))
    errors.push("Must contain at least one uppercase letter.");

  if (!/[a-z]/.test(password))
    errors.push("Must contain at least one lowercase letter.");

  if (!/[0-9]/.test(password))
    errors.push("Must contain at least one number.");

  if (!/[^A-Za-z0-9]/.test(password))
    errors.push("Must contain at least one symbol.");

  return errors;
}


/**
 * ==============================
 * MAIN LOGIN SUBMISSION HANDLER
 * ==============================
 */
loginForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop default form submit
  clearErrors();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  let hasError = false;

  // ---- Validate Email ----
  if (!email) {
    emailError.textContent = "Email must not be empty.";
    emailInput.classList.add("input-error");
    hasError = true;
  } else if (!validUsers[email]) {
    emailError.textContent = "This email does not exist.";
    emailInput.classList.add("input-error");
    hasError = true;
  }

  // ---- Validate Password formatting ----
  const passwordRules = validatePasswordRules(password);
  if (passwordRules.length > 0) {
    passwordError.textContent = passwordRules[0]; // display first error
    passwordInput.classList.add("input-error");
    hasError = true;
  }

  // Stop here if formatting errors exist
  if (hasError) return;

  // ---- Validate password matches stored accounts ----
  if (validUsers[email] !== password) {
    passwordError.textContent = "Incorrect password.";
    passwordInput.classList.add("input-error");
    return;
  }

  // ---- Login Success ----
  userEmailSpan.textContent = email;
  loginForm.classList.add("hidden");
  welcomeSection.classList.remove("hidden");
});


/**
 * LOGOUT BUTTON HANDLER
 * Clears form + shows login again
 */
logoutBtn.addEventListener("click", function () {
  loginForm.reset();
  clearErrors();

  welcomeSection.classList.add("hidden");
  loginForm.classList.remove("hidden");
});
