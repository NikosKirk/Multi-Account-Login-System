// -------------------------
// INDEX.JS
// -------------------------

// --- Password toggle helper ---
function showPasswordById(id) {
    const input = document.getElementById(id);
    if (input) input.type = input.type === "password" ? "text" : "password";
}

// -------------------------
// INDEX.HTML
// -------------------------
if (document.title === "Main") {
    let welcomeText = document.getElementById("welcomeText");
    let text1 = document.getElementById("text1");
    text1.textContent = "Welcome to the Login and Sign Up Page!";
}

// -------------------------
// SIGN UP PAGE
// -------------------------
if (document.title === "Sign Up") {
    const signUpBtn = document.getElementById("signUpSubmitBtn");
    const newUsername = document.getElementById("newUsername");
    const newPassword = document.getElementById("newPassword");
    const confirmPassword = document.getElementById("confirmPassword");
    const email = document.getElementById("email");

    const usernameError = document.getElementById("usernameError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");
    const emailError = document.getElementById("emailError");

   function validateUsername() {
    usernameError.textContent = "";
    const username = newUsername.value;

    if (!username) {
        usernameError.textContent = "❌ Please enter a username!";
        return false;
    }
    if (/\s/.test(username)) {
        usernameError.textContent = "❌ Username cannot contain spaces!";
        return false;
    }

    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    if (accounts.some(acc => acc.username === username)) {
        usernameError.textContent = "❌ Username already taken!";
        return false;
    }

    return true;
}


    function validatePassword() {
    passwordError.textContent = "";
    const password = newPassword.value;
    if (!password) {
        passwordError.textContent = "❌ Please enter a password!";
        return false;
    }
    if (password.length < 8) {
        passwordError.textContent = "❌ Password must be at least 8 characters!";
        return false;
    }
    if (!/[A-Z]/.test(password)) {
        passwordError.textContent = "❌ Password must contain at least one uppercase letter!";
        return false;
    }
    if (!/[0-9]/.test(password)) {
        passwordError.textContent = "❌ Password must contain at least one number!";
        return false;
    }
    if (!/[!@#$%^&*()_\-+=\[\]{}|;:'\",.<>?/]/.test(password)) {
        passwordError.textContent = "❌ Password must contain at least one symbol!";
        return false;
    }
    return true;
}


    function validateConfirmPassword() {
        confirmPasswordError.textContent = "";
        if (confirmPassword.value !== newPassword.value) {
            confirmPasswordError.textContent = "❌ Passwords do not match!";
            return false;
        }
        return true;
    }

    function validateEmail() {
        emailError.textContent = "";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value) {
            emailError.textContent = "❌ Please enter an email!";
            return false;
        }
        if (!emailRegex.test(email.value)) {
            emailError.textContent = "❌ Please enter a valid email!";
            return false;
        }
        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
        const emailUsedCount = accounts.filter(acc => acc.email === email.value).length;
        if (emailUsedCount >= 3) {
            emailError.textContent = "❌ This email is used too many times!";
            return false;
        }
        return true;
    }

    // Live validation
    newUsername.addEventListener("input", validateUsername);
    newPassword.addEventListener("input", () => { validatePassword(); validateConfirmPassword(); });
    confirmPassword.addEventListener("input", validateConfirmPassword);
    email.addEventListener("input", validateEmail);

    signUpBtn.onclick = function() {
        const isUsernameValid = validateUsername();
        const isPasswordValid = validatePassword();
        const isConfirmValid = validateConfirmPassword();
        const isEmailValid = validateEmail();

        if (!isUsernameValid || !isPasswordValid || !isConfirmValid || !isEmailValid) return;

        // Save account
        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
        accounts.push({
            username: newUsername.value,
            password: newPassword.value,
            email: email.value
        });
        localStorage.setItem("accounts", JSON.stringify(accounts));

        alert("✅ Sign Up Successful!");
        window.location.href = "Login.html";
    };
}

// -------------------------
// LOGIN PAGE
// -------------------------
if (document.title === "Login") {
    const loginBtn = document.getElementById("loginSubmitBtn");
    const loginInput = document.getElementById("loginInput");
    const password = document.getElementById("password");

    const loginInputError = document.getElementById("loginInputError");
    const passwordError = document.getElementById("passwordError");

    function validateLoginInput() {
        loginInputError.textContent = "";
        if (!loginInput.value) {
            loginInputError.textContent = "❌ Please enter your username or email!";
            return false;
        }
        return true;
    }

    function validatePasswordLogin() {
        passwordError.textContent = "";
        if (!password.value) {
            passwordError.textContent = "❌ Please enter your password!";
            return false;
        }
        return true;
    }

    // Live validation while typing
   loginBtn.onclick = function() {
    const isLoginValid = validateLoginInput();
    const isPasswordValid = validatePasswordLogin();
    if (!isLoginValid || !isPasswordValid) return;

    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    let user = null;

    // If input matches a username exactly
    user = accounts.find(acc => acc.username === loginInput.value && acc.password === password.value);

    if (!user) {
        // If input looks like email, check all accounts with that email
        const emailAccounts = accounts.filter(acc => acc.email === loginInput.value);
        user = emailAccounts.find(acc => acc.password === password.value);
    }

    if (!user) {
        // Decide which error to show
        const exists = accounts.some(acc => acc.username === loginInput.value || acc.email === loginInput.value);
        if (!exists) {
            loginInputError.textContent = "❌ Wrong username or email!";
            passwordError.textContent = "";
        } else {
            loginInputError.textContent = "";
            passwordError.textContent = "❌ Wrong password!";
        }
        return;
    }

    // Successful login
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    window.location.href = "home.html";
};



}


// -------------------------
// HOME PAGE
// -------------------------
if (document.title === "Home") {
    const welcomeMessage = document.getElementById("welcomeMessage");
    const logoutBtn = document.getElementById("logoutBtn");

    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    if (loggedUser) {
        // Show welcome message
        welcomeMessage.textContent = `Welcome, ${loggedUser.username}!`;

        // Find all accounts with the same email
        const emailAccounts = accounts.filter(acc => acc.email === loggedUser.email);

        // The owner is the first account registered with this email
        const owner = emailAccounts[0];

        // Other accounts excluding owner and current user
        const otherAccounts = emailAccounts
            .filter(acc => acc.username !== owner.username && acc.username !== loggedUser.username)
            .map(acc => acc.username);

        if (emailAccounts.length > 1) {
            // Create the info box
            const infoBox = document.createElement("div");
            infoBox.className = "email-info-box";

            const title = document.createElement("h3");

            // Dynamic message depending on owner or not
            if (loggedUser.username === owner.username) {
                title.textContent = "Other accounts using your email:";
            } else {
                title.textContent = "Accounts using this email:";
            }

            infoBox.appendChild(title);

            const list = document.createElement("div");
            list.className = "email-accounts-list";

            if (loggedUser.username === owner.username) {
                // Owner sees the other accounts
                list.textContent = otherAccounts.join(", ");
            } else {
                // Non-owner sees owner first in yellow, then other accounts (excluding themselves)
                let html = `<span style="color: gold; font-weight:bold;">${owner.username} (Owner)</span>`;
                if (otherAccounts.length > 0) {
                    html += ", " + otherAccounts.join(", ");
                }
                list.innerHTML = html;
            }

            infoBox.appendChild(list);
            document.querySelector(".container").appendChild(infoBox);
        }

    } else {
        // Redirect to login if no user is logged in
        window.location.href = "Login.html";
    }

    // Logout button
    logoutBtn.onclick = function() {
        localStorage.removeItem("loggedInUser");
        window.location.href = "index.html";
    };
}
