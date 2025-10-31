document.addEventListener("DOMContentLoaded", () => {
  // ------------------ LOGIN PAGE LOGIC (index.html) ------------------
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const showSignup = document.getElementById("showSignup");
  const backToLogin = document.getElementById("backToLogin");
  const msg = document.getElementById("message");

  // Switch to signup
  if (showSignup) {
    showSignup.addEventListener("click", (e) => {
      e.preventDefault();
      loginForm.style.display = "none";
      signupForm.style.display = "block";
      showSignup.parentElement.style.display = "none";
      backToLogin.style.display = "block";
    });
  }

  // Switch to login
  if (backToLogin) {
    backToLogin.addEventListener("click", (e) => {
      e.preventDefault();
      signupForm.style.display = "none";
      loginForm.style.display = "block";
      showSignup.parentElement.style.display = "block";
      backToLogin.style.display = "none";
    });
  }

  // --- SIGNUP FORM ---
  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const password = document.getElementById("signupPassword").value.trim();

      if (!name || !email || !password) {
        alert("Please fill all fields before signing up!");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json();

        if (response.ok) {
          alert("Signup successful! Please log in now.");
          signupForm.reset();
          signupForm.style.display = "none";
          loginForm.style.display = "block";
          showSignup.parentElement.style.display = "block";
          backToLogin.style.display = "none";
        } else {
          msg.textContent = data.message || "Signup failed.";
        }
      } catch (err) {
        msg.textContent = "Server error during signup.";
      }
    });
  }

  // --- LOGIN FORM ---
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!name || !email || !password) {
        alert("Please fill all fields before logging in!");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
          localStorage.setItem("username", data.name || name);
          localStorage.setItem("email", email);
          window.location.href = "symptoms.html";
        } else {
          msg.textContent = data.message || "Error logging in.";
        }
      } catch (err) {
        msg.textContent = "Server error. Try again later.";
      }
    });
  }

  // ------------------ GREETING DISPLAY (symptoms.html) ------------------
  const greetingDiv = document.getElementById("greeting");
  const name = localStorage.getItem("username");
  if (name && greetingDiv) {
    greetingDiv.textContent = `Hello, ${name}!`;
  }

  // ------------------ SYMPTOM CHECKER LOGIC ------------------
  const form = document.getElementById("symptomForm");
  const resultDiv = document.getElementById("result");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const symptoms = document.querySelectorAll('input[name="symptom"]:checked');
      const count = symptoms.length;

      let message = "";
      let imgSrc = "";

      if (count === 0 || count === 1) {
        message = "✅ All good! Keep maintaining a healthy lifestyle.";
        imgSrc = "green.png";
      } else if (count <= 3) {
        message = "⚠️ You have some symptoms. Take precautions!";
        imgSrc = "yellow.png";
      } else {
        message = "🚨 Go to doctor immediately and take a blood test!";
        imgSrc = "red.png";
      }

      resultDiv.innerHTML = `
        <div class="result-box">
          <img src="${imgSrc}" alt="Among Us" class="amongus">
          <p>${message}</p>
        </div>
      `;
    });
  }
});
