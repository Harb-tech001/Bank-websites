/**
 * SecureBank Dashboard - Banking Application
 * Features: Account management, transactions, local storage, validation
 */

class BankDashboard {
  constructor() {
    this.currentUser = null;
    this.currentTransactionType = null;
    this.init();
  }

  init() {
    this.bindEvents();
    this.checkSession();
  }

  /**
   * Bind all event listeners
   */
  bindEvents() {
    // Login form
    document
      .getElementById("loginForm")
      .addEventListener("submit", (e) => this.handleLogin(e));

    // Transaction buttons
    document
      .getElementById("depositBtn")
      .addEventListener("click", () => this.openTransactionModal("deposit"));
    document
      .getElementById("withdrawBtn")
      .addEventListener("click", () => this.openTransactionModal("withdraw"));
    document
      .getElementById("saveBtn")
      .addEventListener("click", () => this.openTransactionModal("save"));

    // Modal controls
    document
      .getElementById("closeModal")
      .addEventListener("click", () => this.closeTransactionModal());
    document
      .getElementById("cancelTransaction")
      .addEventListener("click", () => this.closeTransactionModal());
    document
      .getElementById("transactionForm")
      .addEventListener("submit", (e) => this.handleTransaction(e));

    // Logout
    document
      .getElementById("logoutBtn")
      .addEventListener("click", () => this.handleLogout());

    // Clear history
    document
      .getElementById("clearHistoryBtn")
      .addEventListener("click", () => this.clearTransactionHistory());

    // Account number validation
    document
      .getElementById("accountNumber")
      .addEventListener("input", (e) => this.validateAccountNumber(e));

    // Close modal on outside click
    document
      .getElementById("transactionModal")
      .addEventListener("click", (e) => {
        if (e.target.id === "transactionModal") {
          this.closeTransactionModal();
        }
      });
  }

  /**
   * Check if user session exists
   */
  checkSession() {
    const userData = localStorage.getItem("bankUserData");
    if (userData) {
      this.currentUser = JSON.parse(userData);
      this.showDashboard();
    } else {
      this.showLogin();
    }
  }

  /**
   * Validate account number format
   */
  validateAccountNumber(e) {
    let value = e.target.value.replace(/\D/g, ""); // Remove non-digits

    // Ensure it starts with 3
    if (value.length > 0 && !value.startsWith("3")) {
      value = "3" + value.substring(1);
    }

    // Limit to 10 digits
    if (value.length > 10) {
      value = value.substring(0, 10);
    }

    e.target.value = value;

    // Visual feedback
    const isValid = value.length === 10 && value.startsWith("3");
    e.target.classList.toggle("border-red-500", !isValid && value.length > 0);
    e.target.classList.toggle("border-emerald-500", isValid);
  }

  /**
   * Generate a random 10-digit account number starting with 3
   */
  generateAccountNumber() {
    const remaining9Digits = Math.floor(Math.random() * 1000000000)
      .toString()
      .padStart(9, "0");
    return "3" + remaining9Digits;
  }

  /**
   * Handle user login
   */
  handleLogin(e) {
    e.preventDefault();

    const accountName = document.getElementById("accountName").value.trim();
    const accountNumber = document.getElementById("accountNumber").value.trim();

    // Validation
    if (!accountName) {
      this.showMessage("Please enter your account name", "error");
      return;
    }

    if (!accountNumber) {
      // Generate account number if not provided
      const generatedNumber = this.generateAccountNumber();
      document.getElementById("accountNumber").value = generatedNumber;
      this.showMessage(`Account number generated: ${generatedNumber}`, "info");
      return;
    }

    if (accountNumber.length !== 10 || !accountNumber.startsWith("3")) {
      this.showMessage(
        "Account number must be 10 digits and start with 3",
        "error"
      );
      return;
    }

    // Create or load user data
    const existingData = localStorage.getItem(`bank_${accountNumber}`);
    if (existingData) {
      const userData = JSON.parse(existingData);
      if (userData.accountName !== accountName) {
        this.showMessage("Account name does not match records", "error");
        return;
      }
      this.currentUser = userData;
    } else {
      // Create new user
      this.currentUser = {
        accountName,
        accountNumber,
        balance: 0,
        transactions: [],
        totalDeposits: 0,
        totalWithdrawals: 0,
        totalSavings: 0,
        createdAt: new Date().toISOString(),
      };
      this.saveUserData();
    }

    // Save session
    localStorage.setItem("bankUserData", JSON.stringify(this.currentUser));

    this.showMessage("Login successful!", "success");
    setTimeout(() => this.showDashboard(), 1000);
  }

  /**
   * Show login screen
   */
  showLogin() {
    document.getElementById("loginScreen").classList.remove("hidden");
    document.getElementById("dashboard").classList.add("hidden");

    // Clear form
    document.getElementById("loginForm").reset();
  }

  /**
   * Show dashboard
   */
  showDashboard() {
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");

    this.updateDashboard();
  }

  /**
   * Update dashboard with current user data
   */
  updateDashboard() {
    if (!this.currentUser) return;

    // Update account info
    document.getElementById("headerAccountName").textContent =
      this.currentUser.accountName;
    document.getElementById("dashboardAccountName").textContent =
      this.currentUser.accountName;
    document.getElementById("dashboardAccountNumber").textContent =
      this.currentUser.accountNumber;
    document.getElementById("accountBalance").textContent = this.formatCurrency(
      this.currentUser.balance
    );

    // Update stats
    document.getElementById("totalDeposits").textContent = this.formatCurrency(
      this.currentUser.totalDeposits
    );
    document.getElementById("totalWithdrawals").textContent =
      this.formatCurrency(this.currentUser.totalWithdrawals);
    document.getElementById("totalSavings").textContent = this.formatCurrency(
      this.currentUser.totalSavings
    );

    // Update last transaction
    this.updateLastTransaction();

    // Update transaction history
    this.updateTransactionHistory();
  }

  /**
   * Update last transaction display
   */
  updateLastTransaction() {
    const lastTransactionEl = document.getElementById("lastTransaction");

    if (this.currentUser.transactions.length === 0) {
      lastTransactionEl.innerHTML =
        '<p class="text-gray-500">No transactions yet</p>';
      return;
    }

    const lastTransaction =
      this.currentUser.transactions[this.currentUser.transactions.length - 1];
    const typeColors = {
      deposit: "text-emerald-600",
      withdraw: "text-orange-600",
      save: "text-blue-600",
    };

    lastTransactionEl.innerHTML = `
            <div class="flex justify-between items-center">
                <span class="${
                  typeColors[lastTransaction.type]
                } font-medium capitalize">${lastTransaction.type}</span>
                <span class="font-semibold">${this.formatCurrency(
                  lastTransaction.amount
                )}</span>
            </div>
            <p class="text-xs text-gray-500 mt-1">${this.formatDate(
              lastTransaction.timestamp
            )}</p>
        `;
  }

  /**
   * Update transaction history table
   */
  updateTransactionHistory() {
    const tbody = document.getElementById("transactionHistory");

    if (this.currentUser.transactions.length === 0) {
      tbody.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center py-8 text-gray-500">
                        <i class="fas fa-receipt text-4xl mb-2 block"></i>
                        No transactions yet
                    </td>
                </tr>
            `;
      return;
    }

    const typeIcons = {
      deposit: "fa-arrow-up text-emerald-600",
      withdraw: "fa-arrow-down text-orange-600",
      save: "fa-piggy-bank text-blue-600",
    };

    const typeColors = {
      deposit: "text-emerald-600",
      withdraw: "text-orange-600",
      save: "text-blue-600",
    };

    tbody.innerHTML = this.currentUser.transactions
      .slice()
      .reverse()
      .map(
        (transaction) => `
                <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td class="py-3 px-4">
                        <div class="text-sm font-medium text-gray-900">${this.formatDate(
                          transaction.timestamp
                        )}</div>
                        <div class="text-xs text-gray-500">${this.formatTime(
                          transaction.timestamp
                        )}</div>
                    </td>
                    <td class="py-3 px-4">
                        <div class="flex items-center">
                            <i class="fas ${
                              typeIcons[transaction.type]
                            } mr-2"></i>
                            <span class="capitalize font-medium ${
                              typeColors[transaction.type]
                            }">${transaction.type}</span>
                        </div>
                    </td>
                    <td class="py-3 px-4">
                        <span class="font-semibold ${
                          typeColors[transaction.type]
                        }">
                            ${
                              transaction.type === "withdraw" ? "-" : "+"
                            }${this.formatCurrency(transaction.amount)}
                        </span>
                    </td>
                    <td class="py-3 px-4">
                        <span class="font-medium text-gray-900">${this.formatCurrency(
                          transaction.balanceAfter
                        )}</span>
                    </td>
                </tr>
            `
      )
      .join("");
  }

  /**
   * Open transaction modal
   */
  openTransactionModal(type) {
    this.currentTransactionType = type;

    const titles = {
      deposit: "Deposit Money",
      withdraw: "Withdraw Money",
      save: "Save Money",
    };

    document.getElementById("modalTitle").textContent = titles[type];
    document.getElementById("transactionAmount").value = "";
    document.getElementById("transactionModal").classList.remove("hidden");
    document.getElementById("transactionAmount").focus();
  }

  /**
   * Close transaction modal
   */
  closeTransactionModal() {
    document.getElementById("transactionModal").classList.add("hidden");
    this.currentTransactionType = null;
  }

  /**
   * Handle transaction submission
   */
  handleTransaction(e) {
    e.preventDefault();

    const amount = Number.parseFloat(
      document.getElementById("transactionAmount").value
    );

    if (!amount || amount <= 0) {
      this.showMessage("Please enter a valid amount", "error");
      return;
    }

    // Validate withdrawal
    if (
      this.currentTransactionType === "withdraw" &&
      amount > this.currentUser.balance
    ) {
      this.showMessage("Insufficient funds", "error");
      return;
    }

    // Process transaction
    this.processTransaction(this.currentTransactionType, amount);

    this.closeTransactionModal();
    this.showMessage(
      `${
        this.currentTransactionType.charAt(0).toUpperCase() +
        this.currentTransactionType.slice(1)
      } successful!`,
      "success"
    );
  }

  /**
   * Process a transaction
   */
  processTransaction(type, amount) {
    const timestamp = new Date().toISOString();
    let newBalance = this.currentUser.balance;

    // Update balance based on transaction type
    switch (type) {
      case "deposit":
        newBalance += amount;
        this.currentUser.totalDeposits += amount;
        break;
      case "withdraw":
        newBalance -= amount;
        this.currentUser.totalWithdrawals += amount;
        break;
      case "save":
        newBalance += amount;
        this.currentUser.totalSavings += amount;
        break;
    }

    this.currentUser.balance = newBalance;

    // Add transaction to history
    this.currentUser.transactions.push({
      id: Date.now(),
      type,
      amount,
      balanceAfter: newBalance,
      timestamp,
    });

    // Save data and update UI
    this.saveUserData();
    this.updateDashboard();

    // Add animation to balance
    this.animateBalanceUpdate();
  }

  /**
   * Animate balance update
   */
  animateBalanceUpdate() {
    const balanceEl = document.getElementById("accountBalance");
    balanceEl.classList.add("animate-pulse-custom");
    setTimeout(() => {
      balanceEl.classList.remove("animate-pulse-custom");
    }, 2000);
  }

  /**
   * Clear transaction history
   */
  clearTransactionHistory() {
    if (
      confirm(
        "Are you sure you want to clear all transaction history? This action cannot be undone."
      )
    ) {
      this.currentUser.transactions = [];
      this.saveUserData();
      this.updateTransactionHistory();
      this.updateLastTransaction();
      this.showMessage("Transaction history cleared", "info");
    }
  }

  /**
   * Handle logout
   */
  handleLogout() {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("bankUserData");
      this.currentUser = null;
      this.showLogin();
      this.showMessage("Logged out successfully", "info");
    }
  }

  /**
   * Save user data to localStorage
   */
  saveUserData() {
    if (this.currentUser) {
      localStorage.setItem(
        `bank_${this.currentUser.accountNumber}`,
        JSON.stringify(this.currentUser)
      );
      localStorage.setItem("bankUserData", JSON.stringify(this.currentUser));
    }
  }

  /**
   * Format currency
   */
  formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }

  /**
   * Format date
   */
  formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  /**
   * Format time
   */
  formatTime(timestamp) {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  /**
   * Show message notification
   */
  showMessage(message, type = "info") {
    const container = document.getElementById("messageContainer");
    const messageEl = document.createElement("div");

    const colors = {
      success: "bg-emerald-500",
      error: "bg-red-500",
      info: "bg-blue-500",
    };

    const icons = {
      success: "fa-check-circle",
      error: "fa-exclamation-circle",
      info: "fa-info-circle",
    };

    messageEl.className = `${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg mb-2 animate-slide-in-up flex items-center`;
    messageEl.innerHTML = `
            <i class="fas ${icons[type]} mr-2"></i>
            ${message}
        `;

    container.appendChild(messageEl);

    // Auto remove after 3 seconds
    setTimeout(() => {
      messageEl.style.opacity = "0";
      messageEl.style.transform = "translateX(100%)";
      setTimeout(() => {
        if (messageEl.parentNode) {
          messageEl.parentNode.removeChild(messageEl);
        }
      }, 300);
    }, 3000);
  }
}

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new BankDashboard();
});

// Handle page visibility change to require re-login
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    // Page is hidden (tab switched or minimized)
    setTimeout(() => {
      if (document.hidden) {
        // If still hidden after 5 minutes, clear session
        localStorage.removeItem("bankUserData");
      }
    }, 300000); // 5 minutes
  }
});

// Handle page unload to clear session
window.addEventListener("beforeunload", () => {
  localStorage.removeItem("bankUserData");
});
