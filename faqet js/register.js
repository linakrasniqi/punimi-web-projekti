document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.getElementById("registerForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const termsInput = document.getElementById("terms");
  const formMessage = document.getElementById("formMessage");

  if (!registerForm || !emailInput || !passwordInput || !confirmPasswordInput || !formMessage) {
    console.error("Mungon ndonjë element në HTML.");
    return;
  }

  formMessage.style.color = "#d9534f";
  formMessage.style.fontSize = "13px";
  formMessage.style.margin = "5px 0";

  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    formMessage.style.color = "#d9534f";
    formMessage.textContent = "";

    if (name === "" || email === "" || password.trim() === "" || confirmPassword.trim() === "") {
      formMessage.textContent = "Please fill in all fields.";
      return;
    }

    if (password.length < 6) {
      formMessage.textContent = "Password must be at least 6 characters long.";
      return;
    }

    if (password !== confirmPassword) {
      formMessage.textContent = "Passwords do not match!";
      return;
    }

    if (termsInput && !termsInput.checked) {
      formMessage.textContent = "Please agree to the Terms and Conditions.";
      return;
    }

    const newUser = {
      name: name,
      email: email,
      password: password
    };

    localStorage.setItem("aromaUser", JSON.stringify(newUser));
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "perfumes.html";
  });
});