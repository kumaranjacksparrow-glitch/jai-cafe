// ==========================================
// JAI CAFE - LOGIN & AUTHENTICATION SCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const authCard = document.getElementById("authCard");
  const loginForm = document.getElementById("loginForm");
  
  const emailInput = document.getElementById("email");
  const emailGroup = document.getElementById("emailGroup");
  const emailError = document.getElementById("emailError");
  
  const passwordInput = document.getElementById("password");
  const passGroup = document.getElementById("passGroup");
  const passError = document.getElementById("passError");
  
  const togglePassword = document.getElementById("togglePassword");
  const submitBtn = document.getElementById("submitBtn");
  const submitText = document.getElementById("submitText");
  const googleBtn = document.getElementById("googleBtn");
  
  const cardTitle = document.getElementById("cardTitle");
  const cardSubtitle = document.getElementById("cardSubtitle");
  const toggleAuthMode = document.getElementById("toggleAuthMode");
  const promptText = document.getElementById("promptText");
  
  const langSelector = document.getElementById("langSelector");

  // Authentication Mode State (login / register)
  let isLoginMode = true;

  // 1. Password Visibility Toggle
  togglePassword.addEventListener("click", () => {
    const isPassword = passwordInput.getAttribute("type") === "password";
    passwordInput.setAttribute("type", isPassword ? "text" : "password");
    
    // Change icon class
    togglePassword.classList.toggle("fa-eye-slash", !isPassword);
    togglePassword.classList.toggle("fa-eye", isPassword);
    togglePassword.setAttribute("title", isPassword ? "Hide Password" : "Show Password");
  });

  // 2. Clear validation styles on input
  emailInput.addEventListener("input", () => {
    emailGroup.classList.remove("invalid");
  });

  passwordInput.addEventListener("input", () => {
    passGroup.classList.remove("invalid");
  });

  // 3. Email regex validator helper
  function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  }

  // 4. Form Submission Handling
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    let isValid = true;
    const emailVal = emailInput.value.trim();
    const passVal = passwordInput.value.trim();

    // Validate Email
    if (!emailVal) {
      emailError.textContent = "Email address is required.";
      emailGroup.classList.add("invalid");
      isValid = false;
    } else if (!validateEmail(emailVal)) {
      emailError.textContent = "Please enter a valid email address.";
      emailGroup.classList.add("invalid");
      isValid = false;
    } else {
      emailGroup.classList.remove("invalid");
    }

    // Validate Password
    if (!passVal) {
      passError.textContent = "Password is required.";
      passGroup.classList.add("invalid");
      isValid = false;
    } else if (passVal.length < 6) {
      passError.textContent = "Password must be at least 6 characters long.";
      passGroup.classList.add("invalid");
      isValid = false;
    } else {
      passGroup.classList.remove("invalid");
    }

    if (isValid) {
      // Simulate API submit logic
      submitBtn.disabled = true;
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...`;
      
      setTimeout(() => {
        // Success Mock Alert
        alert(isLoginMode 
          ? `Welcome Back, ${emailVal}! Redirecting to your dashboard...` 
          : `Account successfully created for ${emailVal}! Let's log in.`
        );
        
        // Redirect back to showcase
        window.location.href = "product.html";
        
        // Restore btn state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }, 1500);
    }
  });

  // 5. Toggle Mode: Login vs Create Account
  toggleAuthMode.addEventListener("click", (e) => {
    e.preventDefault();
    isLoginMode = !isLoginMode;
    
    // Clear any active errors
    emailGroup.classList.remove("invalid");
    passGroup.classList.remove("invalid");
    
    // Animate card container state change
    authCard.style.transform = "translateY(10px)";
    authCard.style.opacity = "0.7";
    
    setTimeout(() => {
      if (isLoginMode) {
        // Switch to Login Mode
        cardTitle.textContent = "Welcome Back!";
        cardSubtitle.textContent = "Login to continue to your account";
        submitText.textContent = "Login";
        submitBtn.innerHTML = `<i class="fa-solid fa-lock"></i> <span id="submitText">Login</span>`;
        promptText.textContent = "Don't have an account?";
        toggleAuthMode.textContent = "Create Account";
      } else {
        // Switch to Register Mode
        cardTitle.textContent = "Create Account!";
        cardSubtitle.textContent = "Sign up to experience natural freshness";
        submitText.textContent = "Create Account";
        submitBtn.innerHTML = `<i class="fa-solid fa-user-plus"></i> <span id="submitText">Create Account</span>`;
        promptText.textContent = "Already have an account?";
        toggleAuthMode.textContent = "Login Instead";
      }
      
      authCard.style.transform = "translateY(0)";
      authCard.style.opacity = "1";
    }, 200);
  });

  // 6. Google Sign In Mock Action
  googleBtn.addEventListener("click", () => {
    googleBtn.disabled = true;
    const originalBtnHTML = googleBtn.innerHTML;
    googleBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Connecting...`;
    
    setTimeout(() => {
      alert("Successfully authenticated with Google! Redirecting...");
      window.location.href = "product.html";
      googleBtn.disabled = false;
      googleBtn.innerHTML = originalBtnHTML;
    }, 1200);
  });

  // 7. Interactive Language Selector alert
  langSelector.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Language translations are coming soon! Only English is available currently.");
  });

  // Parallax Tilt Effect on Login Card
  authCard.addEventListener("mousemove", (e) => {
    const rect = authCard.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const tiltX = -y / 45;
    const tiltY = x / 45;
    
    authCard.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });

  authCard.addEventListener("mouseleave", () => {
    authCard.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
});
