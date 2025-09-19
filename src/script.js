// // // const passwordInput = document.getElementById("password");
// // // const confirmPasswordInput = document.getElementById("confirmPassword");

// // // === Function to toggle between show/hide password ===
// // // function toggleHideShow(inputId, eyeId) {
// // //   const input = document.getElementById(inputId);
// // //   const eyeIcon = document.getElementById(eyeId);

// // //   if (input.type === "password") {
// // //     input.type = "text";
// // //     eyeIcon.classList.remove("fa-eye-slash");
// // //     eyeIcon.classList.add("fa-eye");
// // //   } else {
// // //     input.type = "confirmPassword";
// // //     eyeIcon.classList.remove("fa-eye");
// // //     eyeIcon.classList.add("fa-eye-slash");
// // //   }
// // // }

// // function toggleHideShow(inputField, eye) {
// //   const input = document.getElementById(inputField);
// //   const icon = document.getElementById(eye);

// //   if (input.type === "password") {
// //     input.type = "text";
// //     icon.classList.remove("fa-eye-slash");
// //     icon.classList.add("fa-eye");
// //   } else {
// //     input.type = "password";
// //     icon.classList.remove("fa-eye");
// //     icon.classList.add("fa-eye-slash");
// //   }
// // }


// // // === Function to show/hide eye icon dynamically ===
// // function handleEyeVisibility(inputId, hideShowId) {
// //   const input = document.getElementById(inputId);
// //   const hideShowDiv = document.getElementById(hideShowId);

// //   input.addEventListener("input", () => {
// //     if (input.value.length > 0) {
// //       hideShowDiv.classList.remove("hidden"); 
// //     } else {
// //       hideShowDiv.classList.add("hidden"); 
// //       input.type = "password"; 
// //     }
// //   });
// // }

// // // === Run after DOM is fully loaded ===
// // document.addEventListener("DOMContentLoaded", () => {
// //   // Handle Password field
// //   handleEyeVisibility("password", "hideShow");

// //   // Handle Confirm Password field
// //   handleEyeVisibility("confirmPassword", "hideShow2");
// // });



// // // Validation patterns
// // const namePattern = /^[A-Za-z\s]{3,}$/;
// // const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// // // Enable confirm password when password is typed
// // const passwordInput = document.getElementById("password");
// // const confirmPasswordInput = document.getElementById("confirmPassword");
// // passwordInput.addEventListener("input", function () {
// //   if (passwordInput.value.length >= 6) {
// //     confirmPasswordInput.disabled = false;
// //     confirmPasswordInput.classList.remove("cursor-not-allowed");
// //     confirmPasswordInput.classList.add("outline-none");
// //   } else {
// //     confirmPasswordInput.disabled = true;
// //     confirmPasswordInput.value = "";
// //     confirmPasswordInput.classList.add("cursor-not-allowed");
// //   }
// // });

// // const firstName = document.getElementById("firstname").value.trim();
// // const lastName = document.getElementById("lastname").value.trim();
// // const email = document.getElementById("email").value.trim();
// // const password = passwordInput.value;
// // const confirmPassword = confirmPasswordInput.value;

// // const firstNameError = document.getElementById("firstnameError");
// // const lastNameError = document.getElementById("lastnameError");
// // const emailError = document.getElementById("emailError");

// // // Form validation on submit
// // const form = document.getElementById("validateFormm");
// // form.addEventListener("submit", function (e) {
// //   e.preventDefault();
// //   let isValid = true;
  
// //   // First name validation
// //   if (!namePattern.test(firstName)) {
// //     firstNameError.textContent =
// //       "First name must alpahbets";
// //     isValid = false;
// //   } else {
// //     firstNameError.textContent = "";
// //   }
// //   // Last name validation
// //   if (!namePattern.test(lastName)) {
// //     lastNameError.textContent =
// //       "Last name must be alphabets.";
// //     isValid = false;
// //   } else {
// //     lastNameError.textContent = "";
// //   }
// //   // Email validation
// //   if (!emailPattern.test(email)) {
// //     emailError.textContent = "Please enter a valid email address.";
// //     isValid = false;
// //   } else {
// //     emailError.textContent = "";
// //   }
// //   // Password validation
// //   if (password.length < 6) {
// //     alert("Password must be at least 6 characters.");
// //     isValid = false;
// //   }
// //   // if (!passwordPattern.test(password)){
// //   //   alert("")
// //   // }
// //   // Confirm password validation
// //   if (password !== confirmPassword) {
// //     alert("Passwords do not match.");
// //     isValid = false;
// //   }
// //   // if (isValid) {
// //   //   alert("Sign up successful!");
// //   //   this.reset();
// //   //   confirmPasswordInput.disabled = true;
// //   // }
// // });


// // === Password toggle (already correct) ===
// function toggleHideShow(inputField, eye) {
//   const input = document.getElementById(inputField);
//   const icon = document.getElementById(eye);

//   if (input.type === "password") {
//     input.type = "text";
//     icon.classList.remove("fa-eye-slash");
//     icon.classList.add("fa-eye");
//   } else {
//     input.type = "password";
//     icon.classList.remove("fa-eye");
//     icon.classList.add("fa-eye-slash");
//   }
// }

// // === Show/hide eye icon dynamically ===
// function handleEyeVisibility(inputId, hideShowId) {
//   const input = document.getElementById(inputId);
//   const hideShowDiv = document.getElementById(hideShowId);

//   input.addEventListener("input", () => {
//     if (input.value.length > 0) {
//       hideShowDiv.classList.remove("hidden");
//     } else {
//       hideShowDiv.classList.add("hidden");
//       input.type = "password";
//     }
//   });
// }

// document.addEventListener("DOMContentLoaded", () => {
//   handleEyeVisibility("password", "hideShow");
//   handleEyeVisibility("confirmPassword", "hideShow2");
// });

// // === Validation patterns ===
// const namePattern = /^[A-Za-z\s]{3,}$/;
// const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// // Enable confirm password dynamically
// const passwordInput = document.getElementById("password");
// const confirmPasswordInput = document.getElementById("confirmPassword");
// passwordInput.addEventListener("input", function () {
//   if (passwordInput.value.length >= 6) {
//     confirmPasswordInput.disabled = false;
//     confirmPasswordInput.classList.remove("cursor-not-allowed");
//     confirmPasswordInput.classList.add("outline-none");
//   } else {
//     confirmPasswordInput.disabled = true;
//     confirmPasswordInput.value = "";
//     confirmPasswordInput.classList.add("cursor-not-allowed");
//   }
// });

// // Error spans
// const firstNameError = document.getElementById("firstnameError");
// const lastNameError = document.getElementById("lastnameError");
// const emailError = document.getElementById("emailError");

// // === Form validation + localStorage ===

// // Hash a password using SubtleCrypto SHA-256 and return hex string
// // async function hashPassword(password) {
// //   const enc = new TextEncoder();
// //   const data = enc.encode(password);
// //   const hashBuffer = await crypto.subtle.digest("SHA-256", data);
// //   // convert buffer to hex
// //   const hashArray = Array.from(new Uint8Array(hashBuffer));
// //   const hashHex = hashArray
// //     .map((b) => b.toString(16).padStart(2, "0"))
// //     .join("");
// //   return hashHex;
// // }

// // === Function to hash a password using SHA-256 ===

// // === Function to hash a password using SHA-256 ===
// async function hashPassword(password) {
//   const encoder = new TextEncoder();
//   const data = encoder.encode(password);
//   const hashBuffer = await crypto.subtle.digest("SHA-256", data); // hash as ArrayBuffer
//   const hashArray = Array.from(new Uint8Array(hashBuffer)); // convert buffer to byte array
//   const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join(""); // convert bytes to hex
//   return hashHex;
// }

// function generateAccountNumber() {
//   const users = getUsers();
//   let accountNumber;
//   do {
//     accountNumber = "3" + Math.floor(1000000000 + Math.random() * 9000000000);
//   } while (users.some((u) => u.accountNumber === accountNumber));
//   return accountNumber;
// }


// // === Form validation + localStorage with hashing ===
// const form = document.getElementById("validateFormm");
// form.addEventListener("submit", async function (e) {
//   e.preventDefault();
//   let isValid = true;

//   // Get fresh values inside submit handler
//   const firstName = document.getElementById("firstname").value.trim();
//   const lastName = document.getElementById("lastname").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const password = passwordInput.value;
//   const confirmPassword = confirmPasswordInput.value;
//   // const users = getUsers();

//   // === VALIDATION ===
//   if (!namePattern.test(firstName)) {
//     firstNameError.textContent = "First name must be alphabets only.";
//     isValid = false;
//   } else {
//     firstNameError.textContent = "";
//   }

//   if (!namePattern.test(lastName)) {
//     lastNameError.textContent = "Last name must be alphabets only.";
//     isValid = false;
//   } else {
//     lastNameError.textContent = "";
//   }

//   if (!emailPattern.test(email)) {
//     emailError.textContent = "Please enter a valid email address.";
//     isValid = false;
//   } else {
//     emailError.textContent = "";
//   }

//   if (password.length < 6) {
//     alert("Password must be at least 6 characters.");
//     isValid = false;
//   }

//   if (password !== confirmPassword) {
//     alert("Passwords do not match.");
//     isValid = false;
//   }

//   // === If valid, hash & save to localStorage ===
//   if (isValid) {
//     const hashedPassword = await hashPassword(password);

//     const userData = {
//       firstName,
//       lastName,
//       email,
//       password: hashedPassword, // store hashed password
//     };

//     localStorage.setItem("userData", JSON.stringify(userData));
//     alert("Sign up successful ✅ (password encrypted and saved)");

//     // form.reset();
//     // confirmPasswordInput.disabled = true;
//     // Hash password and save user with passwordHash
//     const hashed = await hashPassword(password);
//     const users = getUsers()
//     users.push({
//       id: new Date(),
//       fullName,
//       email,
//       password: hashed,
//       accountNumber: generateAccountNumber(),
//       balance: 2000,
//       save: 0,
//       transaction: [],
//       createdAt: new Date().toISOString(),
//     });
//     setUser(users);
//     alert("Registration successful!");
//     window.location.href = "login.html";
//     return true;
//   }
// });
// // function signUp() {
// //   let randomNumber = Math.floor(Math.random() * 10000000000);
// //   let randomNumb = String(randomNumber).padStart(9, "0");
// //   console.log("3" + randomNumb);
// // }
// === Password toggle ===
// === Toggle password visibility ===
function toggleHideShow(inputField, eye) {
  const input = document.getElementById(inputField);
  const icon = document.getElementById(eye);

  if (input.type === "password") {
    input.type = "text";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  } else {
    input.type = "password";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  }
}

// === Show/hide eye icon dynamically ===
function handleEyeVisibility(inputId, hideShowId) {
  const input = document.getElementById(inputId);
  const hideShowDiv = document.getElementById(hideShowId);

  input.addEventListener("input", () => {
    if (input.value.length > 0) {
      hideShowDiv.classList.remove("hidden");
    } else {
      hideShowDiv.classList.add("hidden");
      input.type = "password";
    }
  });
}

// Run on DOM load
document.addEventListener("DOMContentLoaded", () => {
  handleEyeVisibility("password", "hideShow");
  handleEyeVisibility("confirmPassword", "hideShow2");
});

// === Validation patterns ===
const namePattern = /^[A-Za-z\s]{3,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// === Enable confirm password dynamically ===
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

passwordInput.addEventListener("input", function () {
  if (passwordInput.value.length >= 6) {
    confirmPasswordInput.disabled = false;
    confirmPasswordInput.classList.remove("cursor-not-allowed");
    confirmPasswordInput.classList.add("outline-none");
  } else {
    confirmPasswordInput.disabled = true;
    confirmPasswordInput.value = "";
    confirmPasswordInput.classList.add("cursor-not-allowed");
  }
});

// === Error spans ===
const firstNameError = document.getElementById("firstnameError");
const lastNameError = document.getElementById("lastnameError");
const emailError = document.getElementById("emailError");

// === Generate unique 10-digit account number starting with 3 ===
function generateAccountNumber() {
  let randomPart = Math.floor(100000000 + Math.random() * 900000000);
  return "3" + randomPart.toString(); // e.g., 3984729104
}

// === Hash password (simple demo with SHA-256) ===
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// === Save user to localStorage ===
function setUser(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// === Validate form ===
async function validateForm() {
  let isValid = true;

  const firstName = document.getElementById("firstname").value.trim();
  const lastName = document.getElementById("lastname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  // First name
  if (!namePattern.test(firstName)) {
    firstNameError.textContent = "First name must be alphabets only.";
    isValid = false;
  } else {
    firstNameError.textContent = "";
  }

  // Last name
  if (!namePattern.test(lastName)) {
    lastNameError.textContent = "Last name must be alphabets only.";
    isValid = false;
  } else {
    lastNameError.textContent = "";
  }

  // Email
  if (!emailPattern.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  } else {
    emailError.textContent = "";
  }

  // Password
  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    isValid = false;
  }

  // Confirm password
  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    isValid = false;
  }

  // === Check if email already exists ===
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let emailExists = users.some((user) => user.email === email);

  if (emailExists) {
    alert("This email already exists. Please use a different one.");
    isValid = false;
  }

  // === If valid, hash password and save user ===
  if (isValid) {
    const hashed = await hashPassword(password);
    const fullName = firstName + " " + lastName;

    users.push({
      id: new Date().getTime(), // unique ID timestamp
      fullName,
      email,
      password: hashed,
      accountNumber: generateAccountNumber(),
      balance: 2000,
      save: 0,
      transaction: [],
      createdAt: new Date().toISOString(),
    });

    setUser(users);
    return true;
  }

  return false;
}

// === Wire signup form ===
// const signupForm = document.getElementById("validateFormm");
// if (signupForm) {
//   signupForm.addEventListener("submit", async function (ev) {
//     ev.preventDefault();
//     const ok = await validateForm();
//     if (ok) {
//       alert("Registration successful!");
//       window.location.href = "login.html"; // redirect after signup
//     }
//   });
// }

// === Wire signup form ===
const signupForm = document.getElementById("validateFormm");
if (signupForm) {
  signupForm.addEventListener("submit", async function (ev) {
    ev.preventDefault();
    const ok = await validateForm();
    if (ok) {
      // Retrieve the last registered user from localStorage
      let users = JSON.parse(localStorage.getItem("users")) || [];
      let newUser = users[users.length - 1]; // the most recent user
      
      // Show account number in popup
      alert(`Registration successful!\nYour Account Number is: ${newUser.accountNumber}`);
      
      // Redirect to login page after showing account number
      window.location.href = "login.html";
    }
  });
}
