const hamburger = document.querySelector('.hamburger');
  const menu = document.getElementById('hamburgerMenu');
  const body = document.body;
  const darkBtnNav = document.querySelector('.dark-toggle');
  const darkBtnMenu = document.getElementById('darkModeToggle');

  if (hamburger && menu) {
    hamburger.addEventListener('click', e => { menu.classList.toggle('show'); e.stopPropagation(); });
    document.addEventListener('click', e => { if (!menu.contains(e.target) && !hamburger.contains(e.target)) menu.classList.remove('show'); });
  }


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

const categoriesData = {
  expense: [
    {
      name: "Foods & Drinks",
      icon: '<img src="icon_foods.png" alt="Foods & Drinks" />',
      subcategories: [
        { name: "Groceries", icon: '<img src="icon_groceries.png" alt="Groceries" />' },
        { name: "Restaurant, Fast Food", icon: '<img src="icon_restaurant.png" alt="Restaurant" />' },
        { name: "Bar, Cafe", icon: '<img src="icon_bar.png" alt="Bar" />' }
      ]
    },
    {
      name: "Shopping",
      icon: '<img src="icon_shopping.png" alt="Shopping" />',
      subcategories: [
        { name: "Clothes & Shoes", icon: '<img src="icon_clothes.png" alt="Clothes" />' },
        { name: "Drug Store, Chemist", icon: '<img src="icon_drugstore.png" alt="Drug Store" />' },
        { name: "Electronics", icon: '<img src="icon_electronics.png" alt="Electronics" />' },
        { name: "Gifts", icon: '<img src="icon_gifts.png" alt="Gifts" />' },
        { name: "Beauty Products", icon: '<img src="icon_beauty.png" alt="Beauty Products" />' },
        { name: "Jewels, Accessories", icon: '<img src="icon_jewels.png" alt="Jewels" />' },
        { name: "Pets", icon: '<img src="icon_pets.png" alt="Pets" />' },
        { name: "Stationary, Tools", icon: '<img src="icon_stationary.png" alt="Stationary" />' },
        { name: "Furniture, Decoratives", icon: '<img src="icon_furniture.png" alt="Furniture" />' }
      ]
    },
    {
      name: "Housing",
      icon: '<img src="icon_housing.png" alt="Housing" />',
      subcategories: [
        { name: "Rent", icon: '<img src="icon_rent.png" alt="Rent" />' },
        { name: "Maintenance, Repair", icon: '<img src="icon_maintenance.png" alt="Maintenance" />' },
        { name: "Energy, Utilities", icon: '<img src="icon_energy.png" alt="Energy" />' }
      ]
    },
    {
      name: "Transportation",
      icon: '<img src="icon_transportation.png" alt="Transportation" />',
      subcategories: [
        { name: "Public Transport", icon: '<img src="icon_publictransport.png" alt="Public Transport" />' },
        { name: "Taxi", icon: '<img src="icon_taxi.png" alt="Taxi" />' },
        { name: "Business Trips", icon: '<img src="icon_business.png" alt="Business Trips" />' },
        { name: "Trips", icon: '<img src="icon_trips.png" alt="Trips" />' }
      ]
    },
    {
      name: "Vehicle",
      icon: '<img src="icon_vehicle.png" alt="Vehicle" />',
      subcategories: [
        { name: "Fuel", icon: '<img src="icon_fuel.png" alt="Fuel" />' },
        { name: "Parking", icon: '<img src="icon_parking.png" alt="Parking" />' },
        { name: "Vehicle Maintenance", icon: '<img src="icon_vehicemaintenance.png" alt="Vehicle Maintenance" />' },
        { name: "Vehicle Insurance", icon: '<img src="icon_vehicleinsurance.png" alt="Vehicle Insurance" />' }
      ]
    },
    {
      name: "Life & Entertainment",
      icon: '<img src="icon_life.png" alt="Life & Entertainment" />',
      subcategories: [
        { name: "Active Sports, Fitness", icon: '<img src="icon_sports.png" alt="Active Sports" />' },
        { name: "Books, Audio, Subscriptions", icon: '<img src="icon_books.png" alt="Books" />' },
        { name: "Gifts, Charity", icon: '<img src="icon_charity.png" alt="Gifts & Charity" />' },
        { name: "Education", icon: '<img src="icon_education.png" alt="Education" />' },
        { name: "Hobbies", icon: '<img src="icon_hobbies.png" alt="Hobbies" />' },
        { name: "Holidays, Trips, Hotels", icon: '<img src="icon_holidays.png" alt="Holidays" />' },
        { name: "Life Events", icon: '<img src="icon_events.png" alt="Life Events" />' },
        { name: "TV, Films", icon: '<img src="icon_tv.png" alt="TV & Films" />' }
      ]
    },
    {
      name: "Communication",
      icon: '<img src="icon_communication.png" alt="Communication" />',
      subcategories: [
        { name: "Internet", icon: '<img src="icon_internet.png" alt="Internet" />' },
        { name: "Phone", icon: '<img src="icon_phone.png" alt="Phone" />' },
        { name: "Software, Apps, Games", icon: '<img src="icon_software.png" alt="Software" />' },
        { name: "Postal Services", icon: '<img src="icon_postal.png" alt="Postal Services" />' }
      ]
    },
    {
      name: "Financial Expenses",
      icon: '<img src="icon_financial.png" alt="Financial Expenses" />',
      subcategories: [
        { name: "Charges, Fees", icon: '<img src="icon_charges.png" alt="Charges & Fees" />' },
        { name: "Child Support", icon: '<img src="icon_childsupport.png" alt="Child Support" />' },
        { name: "Fines", icon: '<img src="icon_fines.png" alt="Fines" />' },
        { name: "Insurances", icon: '<img src="icon_insurances.png" alt="Insurances" />' },
        { name: "Loan", icon: '<img src="icon_loan.png" alt="Loan" />' },
        { name: "Taxes", icon: '<img src="icon_taxes.png" alt="Taxes" />' }
      ]
    }
  ],
  income: [
    {
      name: "Coupons",
      icon: '<img src="icon_coupons.png" alt="Coupons" />',
      subcategories: []
    },
    {
      name: "Gifts",
      icon: '<img src="icon_gifts.png" alt="Gifts" />',
      subcategories: []
    },
    {
      name: "Interests",
      icon: '<img src="icon_interests.png" alt="Interests" />',
      subcategories: []
    },
    {
      name: "Lending",
      icon: '<img src="icon_lending.png" alt="Lending" />',
      subcategories: []
    },
    {
      name: "Lottery",
      icon: '<img src="icon_lottery.png" alt="Lottery" />',
      subcategories: []
    },
    {
      name: "Refunds",
      icon: '<img src="icon_refunds.png" alt="Refunds" />',
      subcategories: []
    },
    {
      name: "Rental Income",
      icon: '<img src="icon_rental.png" alt="Rental Income" />',
      subcategories: []
    },
    {
      name: "Prize Money",
      icon: '<img src="icon_prize.png" alt="Prize Money" />',
      subcategories: []
    },
    {
      name: "Salary",
      icon: '<img src="icon_salary.png" alt="Salary" />',
      subcategories: []
    }
  ]
};

// === DOM Elements ===
const categorySelect = document.getElementById("categoryName");
const categoryLimit = document.getElementById("categoryLimit");
const addCategoryBtn = document.getElementById("addCategoryBtn");
const budgetList = document.getElementById("budgetList");

// === Populate Category Dropdown ===
if (categorySelect && typeof categoriesData !== "undefined" && categoriesData.expense) {
  categoriesData.expense.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat.name;
    option.textContent = cat.name;
    categorySelect.appendChild(option);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // --- Identify user ---
  const email =
    localStorage.getItem("currentLoginEmail") ||
    localStorage.getItem("currentSignupEmail") ||
    "guest";
  const storageKey = `${email}_budgetLimits`;

  // --- Helper functions ---
  const getBudgets = () =>
    JSON.parse(localStorage.getItem(storageKey) || "{}");

  const saveBudgets = budgets =>
    localStorage.setItem(storageKey, JSON.stringify(budgets));
  
    const getUserTransactions = () => {
    const data = JSON.parse(localStorage.getItem(`${email}_transactions`) || "{}");
    let allTransactions = [];
    Object.values(data).forEach(dateArr => {
      allTransactions = allTransactions.concat(dateArr);
    });
    return allTransactions;
  }



 // === Check Budget Limit  ===  window-globally accesible
  window.checkBudgetLimit = function (category, spentAmount) {
    const budgets = getBudgets();
    const budgetLimit = budgets[category];

    if (!budgetLimit) return; // no budget set

    // get total spent in this category
    const allTransactions =
      JSON.parse(localStorage.getItem(`${email}_transactions`) || "[]");
    const categorySpent = allTransactions
      .filter(t => t.type === "expense" && t.category === category)
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    if (categorySpent > budgetLimit) {
      alert(`⚠️ You have exceeded the budget for ${category}!\nLimit: ₹${budgetLimit}, Spent: ₹${categorySpent}`);
    }
  };

  // --- Render existing budgets ---
  function renderBudgets() {
    const budgets = getBudgets();
    budgetList.innerHTML = "";

    if (Object.keys(budgets).length === 0) {
      budgetList.innerHTML = "<li>No budgets added yet.</li>";
      return;
    }

    Object.entries(budgets).forEach(([cat, limit]) => {
      const li = document.createElement("li");
      li.classList.add("budget-item");
      li.innerHTML = `
        <div class="budget-info">
          <strong>${cat}</strong> — ₹${limit}
        </div>
        <div class="actions">
          <button class="edit-btn">Edit</button>
          <button class="delete-btn">Delete</button>
        </div>
      `;

      // --- Delete Budget ---
      li.querySelector(".delete-btn").addEventListener("click", () => {
        const updatedBudgets = getBudgets();
        delete updatedBudgets[cat];
        saveBudgets(updatedBudgets);
        renderBudgets();
      });

      // --- Edit Budget ---
      li.querySelector(".edit-btn").addEventListener("click", () => {
        categorySelect.value = cat;
        categoryLimit.value = limit;
        addCategoryBtn.textContent = "Update Budget";
      });
      budgetList.appendChild(li);
    });
  }

  // --- Add or Update Budget ---
  addCategoryBtn.addEventListener("click", () => {
    const cat = categorySelect.value.trim();
    const limit = parseFloat(categoryLimit.value);

    if (!cat || Number.isNaN(limit) || limit <= 0) {
      alert("Please select a valid category and enter a positive amount!");
      return;
    }

    const budgets = getBudgets();
    budgets[cat] = limit;
    saveBudgets(budgets);

    alert(`Budget set for ${cat}: ₹${limit}`);

    categoryLimit.value = "";
    categorySelect.value = "";
    addCategoryBtn.textContent = "Add / Update Category";

    renderBudgets();
  });

  // --- Load on start ---
  renderBudgets();
});
