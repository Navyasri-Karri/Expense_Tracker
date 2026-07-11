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
  
const categoriesData = {
  expense: [
    {
      name: "Foods & Drinks",
      icon: '<img src="./assests/Food&drinks.png" alt="Foods & Drinks" />',
      subcategories: [
        { name: "Groceries", icon: '<img src="./assests/groceries.png" alt="Groceries" />' },
        { name: "Restaurant, Fast Food", icon: '<img src="./assests/fast food.png" alt="Restaurant" />' },
        { name: "Bar, Cafe", icon: '<img src="./assests/cafe.png" alt="Bar" />' }
      ]
    },
    {
      name: "Shopping",
      icon: '<img src="./assests/shopping.png" alt="Shopping" />',
      subcategories: [
        { name: "Clothes & Shoes", icon: '<img src="./assests/clothes.png" alt="Clothes" />' },
        { name: "Drug Store, Chemist", icon: '<img src="./assests/medicine.png" alt="Drug Store" />' },
        { name: "Electronics", icon: '<img src="./assests/electronics.png" alt="Electronics" />' },
        { name: "Gifts", icon: '<img src="./assests/gifts.png" alt="Gifts" />' },
        { name: "Beauty Products", icon: '<img src="./assests/beauty products.png" alt="Beauty Products" />' },
        { name: "Jewels, Accessories", icon: '<img src="./assests/jewelry.png" alt="Jewels" />' },
        { name: "Pets", icon: '<img src="./assests/pets.png" alt="Pets" />' },
        { name: "Stationary, Tools", icon: '<img src="./assests/stationary.png" alt="Stationary" />' },
        { name: "Furniture, Decoratives", icon: '<img src="./assests/furniture.png" alt="Furniture" />' }
      ]
    },
    {
      name: "Housing",
      icon: '<img src="./assests/housing.png" alt="Housing" />',
      subcategories: [
        { name: "Rent", icon: '<img src="./assests/rent.png" alt="Rent" />' },
        { name: "Maintenance, Repair", icon: '<img src="./assests/repair.png" alt="Maintenance" />' },
        { name: "Energy, Utilities", icon: '<img src="./assests/energy.png" alt="Energy" />' }
      ]
    },
    {
      name: "Transportation",
      icon: '<img src="./assests/transportation.png" alt="Transportation" />',
      subcategories: [
        { name: "Public Transport", icon: '<img src="./assests/public transport.png" alt="Public Transport" />' },
        { name: "Taxi", icon: '<img src="./assests/taxi.png" alt="Taxi" />' },
        { name: "Business Trips", icon: '<img src="./assests/business.png" alt="Business Trips" />' },
        { name: "Trips", icon: '<img src="./assests/trips.png" alt="Trips" />' }
      ]
    },
    {
      name: "Vehicle",
      icon: '<img src="./assests/vehicle.png" alt="Vehicle" />',
      subcategories: [
        { name: "Fuel", icon: '<img src="./assests/fuel.png" alt="Fuel" />' },
        { name: "Parking", icon: '<img src="./assests/parking.png" alt="Parking" />' },
        { name: "Vehicle Maintenance", icon: '<img src="./assests/maintenance.png" alt="Vehicle Maintenance" />' },
        { name: "Vehicle Insurance", icon: '<img src="./assests/insurance.png" alt="Vehicle Insurance" />' }
      ]
    },
    {
      name: "Life & Entertainment",
      icon: '<img src="./assests/entertainment.png" alt="Life & Entertainment" />',
      subcategories: [
        { name: "Active Sports, Fitness", icon: '<img src="./assests/fitness.png" alt="Active Sports" />' },
        { name: "Books, Audio, Subscriptions", icon: '<img src="./assests/subscription.png" alt="Books" />' },
        { name: "Gifts, Charity", icon: '<img src="./assests/charity.png" alt="Gifts & Charity" />' },
        { name: "Education", icon: '<img src="./assests/education.png" alt="Education" />' },
        { name: "Hobbies", icon: '<img src="./assests/hobbies.png" alt="Hobbies" />' },
        { name: "Holidays, Trips, Hotels", icon: '<img src="./assests/holidays.png" alt="Holidays" />' },
        { name: "Life Events", icon: '<img src="./assests/events.png" alt="Life Events" />' },
        { name: "TV, Films", icon: '<img src="./assests/film.png" alt="TV & Films" />' }
      ]
    },
    {
      name: "Communication",
      icon: '<img src="./assests/communication.png" alt="Communication" />',
      subcategories: [
        { name: "Internet", icon: '<img src="./assests/internet.png" alt="Internet" />' },
        { name: "Phone", icon: '<img src="./assests/phone.png" alt="Phone" />' },
        { name: "Software, Apps, Games", icon: '<img src="./assests/phone.png" alt="Software" />' },
        { name: "Postal Services", icon: '<img src="./assests/postal.png" alt="Postal Services" />' }
      ]
    },
    {
      name: "Financial Expenses",
      icon: '<img src="./assests/finanace.png" alt="Financial Expenses" />',
      subcategories: [
        { name: "Charges, Fees", icon: '<img src="./assests/fees.png" alt="Charges & Fees" />' },
        { name: "Child Support", icon: '<img src="./assests/child support.png" alt="Child Support" />' },
        { name: "Fines", icon: '<img src="./assests/fine.png" alt="Fines" />' },
        { name: "Insurances", icon: '<img src="./assests/life insurance.png" alt="Insurances" />' },
        { name: "Loan", icon: '<img src="./assests/loan.png" alt="Loan" />' },
        { name: "Taxes", icon: '<img src="./assests/taxes.png" alt="Taxes" />' }
      ]
    }
  ],
  income: [
    {
      name: "Coupons",
      icon: '<img src="./assests/coupons.png" alt="Coupons" />',
      subcategories: []
    },
    {
      name: "Gifts",
      icon: '<img src="./assests/gift.png" alt="Gifts" />',
      subcategories: []
    },
    {
      name: "Interests",
      icon: '<img src="./assests/interest.png" alt="Interests" />',
      subcategories: []
    },
    {
      name: "Lottery",
      icon: '<img src="./assests/lottery.png" alt="Lottery" />',
      subcategories: []
    },
    {
      name: "Refunds",
      icon: '<img src="./assests/refund.png" alt="Refunds" />',
      subcategories: []
    },
    {
      name: "Rental Income",
      icon: '<img src="./assests/rent (2).png" alt="Rental Income" />',
      subcategories: []
    },
    {
      name: "Prize Money",
      icon: '<img src="./assests/prize.png" alt="Prize Money" />',
      subcategories: []
    },
    {
      name: "Salary",
      icon: '<img src="./assests/salary.png" alt="Salary" />',
      subcategories: []
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const menu = document.getElementById("hamburgerMenu");

  // Hamburger toggle
  if (hamburger && menu) {
    hamburger.addEventListener("click", (e) => {
      menu.classList.toggle("show");
      e.stopPropagation();
    });
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
        menu.classList.remove("show");
      }
    });
  }

  // DOM Elements
  const currentEmail = localStorage.getItem("currentLoginEmail") || "guest";
  const transactionKey = `${currentEmail}_transactions`;
  const transactionsObj = JSON.parse(localStorage.getItem(transactionKey) || "{}");
  const allTransactions = Object.values(transactionsObj).flat();

  const transactionList = document.getElementById("transactionList");
  const filterCategory = document.getElementById("filterCategory");
  const fromDateInput = document.getElementById("fromDate");
  const toDateInput = document.getElementById("toDate");
  const filterBtn = document.getElementById("filterBtn");
  const resetBtn = document.getElementById("resetBtn");

  // Populate categories dropdown
  function populateCategories() {
    const categories = [
      ...categoriesData.expense.map(c => c.name),
      ...categoriesData.income.map(c => c.name)
    ];
    categories.forEach(cat => {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat;
      filterCategory.appendChild(option);
    });
  }
  populateCategories();

  // Helper: get category icon
  function getCategoryIcon(type, category, subcategory) {
    const list = categoriesData[type] || [];
    const cat = list.find(c => c.name === category);
    if (!cat) return "";
    if (subcategory) {
      const sub = cat.subcategories?.find(s => s.name === subcategory);
      return sub ? sub.icon : cat.icon;
    }
    return cat.icon;
  }

  // Render transactions
  function render(transactions) {
    transactionList.innerHTML = "";
    if (!transactions.length) {
      transactionList.innerHTML = `<p class="no-data">No transactions found</p>`;
      return;
    }

    transactions.forEach(t => {
      const iconHTML = getCategoryIcon(t.type, t.category, t.subcategory);
      const div = document.createElement("div");

      div.classList.add("transaction-item");
      div.innerHTML = `
        <div class="left">
          <div class="icon">${iconHTML}</div>
          <div class="details">
            <strong>${t.category}${t.subcategory ? " - " + t.subcategory : ""}</strong>
            <span>${t.time ? new Date(t.time).toLocaleDateString() : t.date}</span>
          </div>
        </div>
        <div class="amount ${t.type}">
          ${t.type === "income" ? "+" : "-"}${t.amount}
        </div>
      `;
      transactionList.appendChild(div);
    });
  }

  // Apply filters (category + date range)
  function applyFilters() {
  const catVal = filterCategory.value.trim();
  const fromDate = fromDateInput.value; // YYYY-MM-DD
  const toDate = toDateInput.value;     // YYYY-MM-DD

  let filtered = allTransactions;

  // Filter by category
  if (catVal) {
    filtered = filtered.filter(t => t.category === catVal);
  }

  // Filter by date
  if (fromDate) {
    filtered = filtered.filter(t => {
      const txnDate = t.date || (t.time ? new Date(t.time).toISOString().split("T")[0] : null);
      return txnDate && txnDate >= fromDate;
    });
  }

  if (toDate) {
    filtered = filtered.filter(t => {
      const txnDate = t.date || (t.time ? new Date(t.time).toISOString().split("T")[0] : null);
      return txnDate && txnDate <= toDate;
    });
  }

  render(filtered);
}

  filterBtn.addEventListener("click", applyFilters);

  resetBtn.addEventListener("click", () => {
    filterCategory.value = "";
    fromDateInput.value = "";
    toDateInput.value = "";
    render(allTransactions);
  });

  // Initial render
  render(allTransactions);
});