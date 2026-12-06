
        document.addEventListener("DOMContentLoaded", function () {

            const form = document.getElementById("login-form");

            const fullname = document.getElementById("fullname");
            const accountType = document.getElementById("account-type");
            const email = document.getElementById("email");
            const password = document.getElementById("password");
            const confirmPassword = document.getElementById("confirmpassword");

            const message = document.getElementById("form-message");
            const submitButton = document.getElementById("submit-button");

            // Change button text for registration
            submitButton.textContent = "Create Account";

            // Hide forgot password section on registration page
            const forgotRow = document.getElementById("forgot-row");

            if (forgotRow) {
                forgotRow.style.display = "none";
            }

            // Show / Hide Password
            document.querySelectorAll(".password-toggle").forEach(function (button) {

                button.addEventListener("click", function () {

                    const input = this.parentElement.querySelector("input");

                    if (input.type === "password") {
                        input.type = "text";
                        this.textContent = "Hide";
                    } else {
                        input.type = "password";
                        this.textContent = "Show";
                    }

                 });

            });

            // Display message
            function showMessage(text, type) {

                message.textContent = text;
                message.className = "form-message " + type;

            }

            // Registration Form
            form.addEventListener("submit", function (event) {

                event.preventDefault();

                const nameValue = fullname.value.trim();
                const emailValue = email.value.trim().toLowerCase();
                const passwordValue = password.value;
                const confirmValue = confirmPassword.value;

                // Full name validation
                if (nameValue.length < 3) {
                    showMessage("Please enter your full name.", "error");
                    fullname.focus();
                    return;
                }

                // Email validation
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailPattern.test(emailValue)) {
                    showMessage("Please enter a valid email address.", "error");
                    email.focus();
                    return;
                }

                // Password validation
                if (passwordValue.length < 6) {
                    showMessage("Password must contain at least 6 characters.", "error");
                    password.focus();
                    return;
                }

                // Confirm password validation
                if (passwordValue !== confirmValue) {
                    showMessage("Passwords do not match!", "error");
                    confirmPassword.focus();
                    return;
                }

                // Get existing users
                const users = JSON.parse(localStorage.getItem("users")) || [];

                // Check duplicate email
                const existingUser = users.find(function (user) {
                    return user.email === emailValue;
                });

                if (existingUser) {
                    showMessage("This email is already registered.", "error");
                    email.focus();
                    return;
                }

                // Create new user
                const newUser = {
                    fullname: nameValue,
                    accountType: accountType.value,
                    email: emailValue,
                    password: passwordValue
                };

                // Save user
                users.push(newUser);

                localStorage.setItem("users", JSON.stringify(users));

                showMessage("Registration successful! Redirecting to login...", "success");

                form.reset();

                // Redirect to login page
                setTimeout(function () {
                    window.location.href = "login.html";
                }, 2000);

            });

            // Demo Student Button
            document.getElementById("demo-student").addEventListener("click", function () {

                fullname.value = "Demo Student";
                accountType.value = "student";
                email.value = "student@example.com";
                password.value = "student123";
                confirmPassword.value = "student123";

                showMessage("Demo student details filled successfully.", "success");

            });

            // Demo Owner Button
            document.getElementById("demo-owner").addEventListener("click", function () {

                fullname.value = "Demo Owner";
                accountType.value = "owner";
                email.value = "owner@example.com";
                password.value = "owner123";
                confirmPassword.value = "owner123";

                showMessage("Demo owner details filled successfully.", "success");

            });

        });
    
document.querySelector('[data-uni-event="1"]').addEventListener("click", function(event) { openLogin(); });