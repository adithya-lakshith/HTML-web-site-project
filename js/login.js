
      // Show / Hide Password
      const password = document.getElementById("password");
      const togglePassword = document.getElementById("toggle-password");

      togglePassword.addEventListener("click", function () {
        if (password.type === "password") {
          password.type = "text";
          togglePassword.textContent = "Hide";
        } else {
          password.type = "password";
          togglePassword.textContent = "Show";
        }
      });


      // Login Form Validation
      const loginForm = document.getElementById("login-form");

      loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const accountType = document.getElementById("account-type").value;
        const email = document.getElementById("email").value.trim();
        const passwordValue = password.value;
      
        const message = document.getElementById("form-message");
      
        if (email === "" || passwordValue === "") {
          message.textContent = "Please fill in all fields!";
          message.style.color = "red";
          return;
        }

        if (!email.includes("@") || !email.includes(".")) {
          message.textContent = "Please enter a valid email address!";
          message.style.color = "red";
          return;
        }

        if (passwordValue.length < 6) {
          message.textContent = "Password must be at least 6 characters!";
          message.style.color = "red";
          return;
        }

        message.style.color = "green";

        if (accountType === "student") {
          message.textContent = "Student login successful!";
        } else {
          message.textContent = "Owner login successful!";
        }
        const button = document.getElementById("submit-button");
        button.disabled = true;
        button.classList.add("uni-loading");
        button.textContent = "Signing in...";
        setTimeout(() => { window.location.href = accountType === "student" ? "student-portal.html" : "owner-dashboard.html"; }, 1000);
      });


      // Demo Student Button
      document.getElementById("demo-student").addEventListener("click", function () {
        document.getElementById("account-type").value = "student";
        document.getElementById("email").value = "student@sci.ruh.ac.lk";
        password.value = "student123";
      });


      // Demo Owner Button
      document.getElementById("demo-owner").addEventListener("click", function () {
        document.getElementById("account-type").value = "owner";
        document.getElementById("email").value = "owner@gmail.com";
        password.value = "owner123";
      });


      // Forgot Password
      document.getElementById("forgot-link").addEventListener("click", function (event) {
        event.preventDefault();
        alert("Please contact the administrator to reset your password.");
      });

    
document.querySelector('[data-uni-event="1"]').addEventListener("click", function(event) { openLogin(); });