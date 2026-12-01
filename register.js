const registerForm = document.getElementById("registerForm");
const passwordInput = document.getElementById("password");ms
const formMessage = document.getElementById("formMessage");

if(formMessage){
    formMessage.style.marginTop = "8px";
    formMessage.style.fontSize = "0.95rem";
    formMessage.style.fontWeight = "600";
    formMessage.style.textAlign = "center";
}
registerForm.addEventListener("submit",  (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value
    const perfume = document.getElementById("perfume").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const terms = document.getElementById("terms").checked;

    if (password.length < 6){
        formMessage.textContent = "Password must be at least 6 characters.";
        formMessage.style.color = "#9e2a2b";
        return;
    }
    if(!gender){
        formMessage.textContent="Please select your gender.";
        formMessage.style.color ="#9e2a2b";
        return;
    }
    if(!terms){
        formMessage.textContent= "Please agree to the Terms and Conditions.";
        formMessage.style.color = "#9e2a2b";
        return;
    }
    formMessage.textContent = 'Welcome,${name}! Registered with ${perfume}.';
    formMessage.style.color = "#2f5d3a";
    registerForm.reset();

});