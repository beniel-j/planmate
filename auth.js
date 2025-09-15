// Show Login/register toggle 
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

if (document.getElementById("show-login")) {
    document.getElementById("show-login").onclick = () => {
        loginForm.classList.remove("hidden");
        registerForm.classList.add("hidden");
    };
}

if (document.getElementById("show-register")) {
    document.getElementById("show-register").onclick = () => {
        registerForm.classList.remove("hidden");
        loginForm.classList.add("hidden");
    };
}

// Register Logic
if (document.getElementById("register-form")) {
    document.getElementById("register-form").addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("register-name").value;
        const email = document.getElementById("register-email").value;
        const password = document.getElementById("register-password").value;

        const user = { name, email, password };
        localStorage.setItem("planmate-user", JSON.stringify(user));
        alert("Registration Successful! Please login now.");
        window.location.href = "login.html";
    });
}

// Login Logic
if (document.getElementById("login-form")) {
    document.getElementById("login-form").addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;

        const savedUser = JSON.parse(localStorage.getItem("planmate-user"));

        if (savedUser && savedUser.email === email && savedUser.password === password) {
            localStorage.setItem("loggedIn", "true"); // ✅ Set login flag
            alert("Login Successful!");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid credentials! Please try again.");
        }
    });
}
