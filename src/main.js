// // === Password toggle ===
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

// // Login logic: guard DOM queries and attach handler if on login page
// const loginEmailEl = document.getElementById("login_email");
// const loginPasswordEl = document.getElementById("login_password");
// const loginBtn = document.getElementById("loginBtn");

// if (loginBtn && loginEmailEl && loginPasswordEl) {
//   loginBtn.addEventListener("click", async function () {
//     const email = loginEmailEl.value.trim();
//     const password = loginPasswordEl.value;
//     if (!email || !password) {
//       alert("Please enter email and password.");
//       return;
//     }
//     const users = getUsers();
//     const user = users.find((u) => u.email === email);
//     if (!user) {
//       alert("No account found for this email.");
//       return;
//     }
//     // Compute hash of entered password
//     const hashedInput = await hashPassword(password);
//     // Support legacy plain-text stored password (if any)
//     const matches =
//       (user.password && user.password === hashedInput) ||
//       (user.password && user.password === password);
//     if (matches) {
//       // Simple session marker
//       sessionStorage.setItem(
//         "loggedInUser",
//         JSON.stringify({
//           email: user.email,
//           fullName: user.fullName || "",
//           accountNumber: user.accountNumber,
//           transaction: user.transaction,
//           saves: user.save,
//           balance: user.balance,
//         })
//       );
//       alert("Login successful!");
//       // redirect to home (or dashboard)
//       window.location.href = "index.html";
//     } else {
//       alert("Incorrect password.");
//     }
//   });
// }


// main.js (fixed + robust)

(function () {
  // === Toggle password visibility (keeps working as before) ===
  function toggleHideShow(inputField, eye) {
    const input = document.getElementById(inputField);
    const icon = document.getElementById(eye);
    if (!input || !icon) return;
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
  // expose globally so inline onclick="toggleHideShow(...)" still works
  window.toggleHideShow = toggleHideShow;

  // === Utilities ===
  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem("users")) || [];
    } catch (e) {
      console.error("Failed to parse users from localStorage:", e);
      return [];
    }
  }

  function setUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
  }

  // SHA-256 hashing when available. Falls back to a simple (non-crypto) hash if not available.
  async function hashPassword(password) {
    if (!password) return "";
    // Prefer secure Web Crypto API
    if (
      window.crypto &&
      crypto.subtle &&
      typeof crypto.subtle.digest === "function"
    ) {
      try {
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hashBuffer = await crypto.subtle.digest("SHA-256", data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      } catch (err) {
        console.warn("Web Crypto digest failed, falling back to simple hash", err);
      }
    }
    // Fallback (NOT cryptographically secure) - only for dev/testing in insecure contexts
    return simpleNonCryptoHash(password);
  }

  function simpleNonCryptoHash(s) {
    // Very small deterministic fallback hash (for dev only).
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    // return as hex string
    return ("00000000" + h.toString(16)).slice(-8);
  }

  // === DOM-ready wiring ===
  document.addEventListener("DOMContentLoaded", () => {
    const loginEmailEl = document.getElementById("login_email");
    const loginPasswordEl = document.getElementById("login_password");
    const loginBtn = document.getElementById("loginBtn");

    // Debug if elements not found
    if (!loginBtn || !loginEmailEl || !loginPasswordEl) {
      console.warn(
        "Login elements not found. loginBtn:",
        !!loginBtn,
        "loginEmail:",
        !!loginEmailEl,
        "loginPassword:",
        !!loginPasswordEl
      );
      return;
    }

    loginBtn.addEventListener("click", async function (ev) {
      try {
        const email = loginEmailEl.value.trim();
        const password = loginPasswordEl.value;

        if (!email || !password) {
          alert("Please enter email and password.");
          return;
        }

        const users = getUsers();
        const user = users.find((u) => u.email === email);

        if (!user) {
          alert("No account found for this email.");
          return;
        }

        // Hash input (will use Web Crypto when available)
        const hashedInput = await hashPassword(password);

        // stored password might be hashed (recommended) or legacy plaintext
        const stored = user.password || "";

        const matches = stored === hashedInput || stored === password;

        if (matches) {
          // store a minimal session marker
          sessionStorage.setItem(
            "loggedInUser",
            JSON.stringify({
              email: user.email,
              fullName: user.fullName || "",
              accountNumber: user.accountNumber || "",
              transaction: user.transaction || [],
              saves: user.save || 0,
              balance: user.balance || 0,
            })
          );
          alert("Login successful!");
          // redirect to dashboard or index
          window.location.href = "dashboard.html";
        } else {
          alert("Incorrect password.");
        }
      } catch (err) {
        console.error("Login handler error:", err);
        alert("An error occurred during login. Check console for details.");
      }
    });
  });
})();

