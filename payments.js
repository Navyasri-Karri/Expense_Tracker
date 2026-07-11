// ===== HAMBURGER & DARK MODE =====
const hamburger = document.querySelector('.hamburger');
const menu = document.getElementById('hamburgerMenu');
const body = document.body;
const darkBtnNav = document.querySelector('.dark-toggle');
const darkBtnMenu = document.getElementById('darkModeToggle');

if (hamburger && menu) {
  hamburger.addEventListener('click', e => {
    menu.classList.toggle('show');
    e.stopPropagation();
  });

  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
      menu.classList.remove('show');
    }
  });
}

if (darkBtnNav) darkBtnNav.addEventListener('click', () => body.classList.toggle('dark'));
if (darkBtnMenu) darkBtnMenu.addEventListener('click', () => body.classList.toggle('dark'));

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    const confirmLogout = confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      localStorage.removeItem('currentUserData');
      window.location.href = 'index.html';
    }
  });

   // Load user info
  const userData = JSON.parse(localStorage.getItem('currentUserData'));
  if (userData) {
    const money = document.getElementById('startingMoneyDisplay');
    const userNameMenu = document.getElementById('userNameMenu');
    if (money) money.innerText = userData.currency + userData.startingMoney;
    if (userNameMenu) userNameMenu.innerText = userData.name;
  }
  
// ===== PLANNED PAYMENTS FUNCTIONALITY =====
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("paymentForm");
  const list = document.getElementById("upcomingList");

  const email = localStorage.getItem("currentLoginEmail") || localStorage.getItem("currentSignupEmail") || "guest";

  // Get / Save payments
  function getPayments() {
    return JSON.parse(localStorage.getItem(email + "_payments") || "{}");
  }

  function savePayments(payments) {
    localStorage.setItem(email + "_payments", JSON.stringify(payments));
  }

  // Render all payments
  function showPayments() {
    const payments = getPayments();
    list.innerHTML = "";

    const allPayments = [];
    for (let date in payments) {
      payments[date].forEach((p) => allPayments.push({ ...p, date }));
    }

    if (allPayments.length === 0) {
      list.innerHTML = "<li>No upcoming payments</li>";
      return;
    }

    // Sort by date
    allPayments.sort((a, b) => new Date(a.date) - new Date(b.date));

    allPayments.forEach((p, i) => {
      const li = document.createElement("li");
      li.classList.add("payment-item");
      li.innerHTML = `
        <div class="payment-info">
          <strong>${p.title}</strong><br>
          ₹${p.amount}  <small>${p.date}</small>
        </div>
        <div class="payment-buttons">
          <button class="editBtn" data-date="${p.date}" data-index="${i}">Edit</button>
          <button class="deleteBtn" data-date="${p.date}" data-index="${i}">Delete</button>
        </div>
      `;
      list.appendChild(li);
    });
  }

  // Add new payment
  form.addEventListener("submit", (e) => {
    e.preventDefault(); //prevents from loading page when clicked
    const title = document.getElementById("paymentTitle").value.trim();
    const amount = parseFloat(document.getElementById("paymentAmount").value);
    const date = document.getElementById("paymentDate").value;

    if (!title || !amount || !date) {
      alert("Please fill all fields.");
      return;
    }

    const payments = getPayments();
    if (!payments[date]) payments[date] = [];
    payments[date].push({ title, amount });

    savePayments(payments);
    form.reset();//after saving resets input form
    showPayments();
  });

  // Delete payment
  function deletePayment(date, index) {
    const payments = getPayments();

    // Flatten again to find correct date & index
    const allPayments = [];
    for (let d in payments) {
      payments[d].forEach((p) => allPayments.push({ ...p, date: d }));
    }

    const target = allPayments[index];
    if (!target) return;

    const listByDate = payments[target.date];
    listByDate.splice(listByDate.findIndex(p => p.title === target.title && p.amount === target.amount), 1);
    if (listByDate.length === 0) delete payments[target.date];

    savePayments(payments);
    showPayments();
  }

  // Edit payment
  function editPayment(date, index) {
    const payments = getPayments();

    // Flatten all for consistent index lookup
    const allPayments = [];
    for (let d in payments) {
      payments[d].forEach((p) => allPayments.push({ ...p, date: d }));
    }

    const target = allPayments[index];
    if (!target) return;

    const li = list.children[index];
    li.innerHTML = `
      <div class="edit-fields">
        <input type="text" id="editTitle" value="${target.title}">
        <input type="number" id="editAmount" value="${target.amount}">
        <input type="date" id="editDate" value="${target.date}">
        <button class="saveEditBtn">Save</button>
      </div>
    `;

    li.querySelector(".saveEditBtn").addEventListener("click", () => {
      const newTitle = li.querySelector("#editTitle").value.trim();
      const newAmount = parseFloat(li.querySelector("#editAmount").value);
      const newDate = li.querySelector("#editDate").value;

      if (!newTitle || !newAmount || !newDate) {
        alert("Please fill all fields.");
        return;
      }

      // Remove old entry and add new one
      const oldList = payments[target.date];
      const idx = oldList.findIndex(p => p.title === target.title && p.amount === target.amount);
      oldList.splice(idx, 1);
      if (oldList.length === 0) delete payments[target.date];

      if (!payments[newDate]) payments[newDate] = [];
      payments[newDate].push({ title: newTitle, amount: newAmount });

      savePayments(payments);
      showPayments();
    });
  }

  // Handle clicks (edit/delete)
  list.addEventListener("click", (e) => {
    if (e.target.classList.contains("deleteBtn")) {
      const date = e.target.dataset.date;
      const index = e.target.dataset.index;
      deletePayment(date, index);
    } else if (e.target.classList.contains("editBtn")) {
      const date = e.target.dataset.date;
      const index = e.target.dataset.index;
      editPayment(date, index);
    }
  });

  // Initial load
  showPayments();
});
