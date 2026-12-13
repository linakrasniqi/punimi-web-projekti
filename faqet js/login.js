const loginForm = document.querySelector(".login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitButton = document.querySelector(".button-signin");
const forgotLink = document.querySelector(".forgot-link");

const errorMessage = document.createElement("p");
errorMessage.style.color = "#d9534f";
errorMessage.style.fontSize = "13px";
errorMessage.style.margin = "5px 0";
loginForm.insertBefore(errorMessage, submitButton);

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  errorMessage.style.color = "#d9534f";
  errorMessage.textContent = "";

  if (email === "" || password === "") {
    errorMessage.textContent = "Please fill in both email and password.";
    return;
  }

  if (password.length < 6) {
    errorMessage.textContent = "Password must be at least 6 characters long.";
    return;
  }

  const savedUser = JSON.parse(localStorage.getItem("aromaUser"));

  if (savedUser) {
    if (email !== savedUser.email || password !== savedUser.password) {
      errorMessage.textContent = "Invalid email or password!";
      return;
    }
  } else {
    localStorage.setItem("aromaUser", JSON.stringify({ email: email }));
  }

  localStorage.setItem("isLoggedIn", "true");
  window.location.href = "epara.html";
});

forgotLink.addEventListener("click", function (event) {
  event.preventDefault();
  const email = emailInput.value.trim();

  if (email === "") {
    errorMessage.style.color = "#d9534f";
    errorMessage.textContent = "Please enter your email above to reset your password.";
  } else {
    errorMessage.style.color = "#2e7d32";
    errorMessage.textContent = "A password reset link has been sent to " + email;
  }
});
